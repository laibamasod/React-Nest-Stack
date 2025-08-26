import {
  ConflictException,
  Injectable,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { Response } from 'express';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma.service';
import { LoginUserDto } from './dto/login-user.dto';
import { JwtService } from '@nestjs/jwt';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}
  async create(createUserDto: CreateUserDto): Promise<User> {
    // Check if the email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException(
        'Email already exists, please use a new one.',
      );
    }

    const hash = await this.hashPassword(createUserDto.password);
    createUserDto.password = hash;
    return await this.prisma.user.create({
      data: createUserDto,
      select: {
        email: true,
        id: true,
      },
    });
  }

  async hashPassword(password: string): Promise<string> {
    const salt: string = await bcrypt.genSalt();
    const hashed: string = await bcrypt.hash(password, salt);
    return hashed;
  }

  async login(
    loginUserDto: LoginUserDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ accessToken: string; userId: string }> {
    const user = await this.prisma.user.findFirst({
      where: { email: loginUserDto.email },
      select: {
        id: true,
        email: true,
        password: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Email does not exist');
    }

    const passwordMatch = await bcrypt.compare(
      loginUserDto.password,
      user.password,
    );

    if (!passwordMatch) {
      throw new UnauthorizedException('Password is incorrect');
    }

    const { accessToken, refreshToken } = await this.generateUserToken(user.id);
    this.setCookie(res, refreshToken); // setting refresh token in cookie
    return { accessToken, userId: user.id }; // only returning access token
  }

  async refreshToken(
    @Req() req: Request & { cookies: Record<string, string> },
    @Res({ passthrough: true }) res: Response,
  ): Promise<{
    accessToken: string;
  }> {
    const refreshTokenCookie = req.cookies?.refreshToken;
    if (!refreshTokenCookie) {
      throw new UnauthorizedException('Authentication Failed');
    }

    const token = await this.prisma.refreshToken.findFirst({
      where: {
        token: refreshTokenCookie,
        expiresAt: { gte: new Date() },
      }, // ensure token is not expired
    });
    if (!token) {
      throw new UnauthorizedException('Authentication Failed');
    }

    const { accessToken, refreshToken } = await this.generateUserToken(
      token.userId,
    );

    this.setCookie(res, refreshToken); // setting refresh token in cookie
    return { accessToken }; // only returning access token
  }

  async generateUserToken(userId: string) {
    const accessToken = this.jwtService.sign({ userId }, { expiresIn: '1h' });
    const refreshToken = uuidv4();

    // store in DB
    await this.storeRefreshToken(userId, refreshToken);

    return { accessToken, refreshToken }; //return access token, refresh token
  }

  setCookie = (res: Response, refreshToken: string): void => {
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    });
  };

  async storeRefreshToken(userId: string, refreshToken: string) {
    await this.prisma.refreshToken.upsert({
      where: {
        userId: userId,
      },
      update: {
        token: refreshToken,
        expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
      },
      create: {
        token: refreshToken,
        user: {
          connect: {
            id: userId,
          },
        },
        expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
      },
    });
  }

  async logout(
    @Req() req: Request & { cookies: Record<string, string> },
    @Res({ passthrough: true }) res: Response,
  ) {
    try {
      // Get refresh token from cookies
      const refreshToken = req.cookies?.refreshToken;
      if (!refreshToken) {
        res.clearCookie('refreshToken', {
          httpOnly: true,
          secure: true,
          sameSite: 'strict',
        });
        return { message: 'No refresh token found. Cookie cleared.' };
      }

      // 2. Find refresh token in RefreshToken table (including user reference)
      const existingToken = await this.prisma.refreshToken.findUnique({
        where: { token: refreshToken },
        include: { user: true }, // Fetch associated user
      });

      if (!existingToken) {
        res.clearCookie('refreshToken', {
          httpOnly: true,
          secure: true,
          sameSite: 'strict',
        });
        throw new UnauthorizedException('Invalid refresh token.');
      }

      // 3. Delete the refresh token entry from RefreshToken table
      await this.prisma.refreshToken.delete({
        where: { id: existingToken.id },
      });

      // 4. Clear the refresh token cookie
      res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
      });

      return { message: 'Logout successful.' };
    } catch (err) {
      throw new UnauthorizedException(err, 'Failed to logout');
    }
  }

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
