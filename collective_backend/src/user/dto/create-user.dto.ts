import {
  IsString,
  IsEmail,
  IsBoolean,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(3, { message: 'Name must be at least 3 characters' })
  @MaxLength(30, { message: 'Name cannot exceed 30 characters' })
  @Matches(/^[A-Za-z\s.'-]+$/, {
    message:
      'Name can only contain letters, spaces, dots, apostrophes, or hyphens',
  })
  name!: string;

  @IsEmail({}, { message: 'Enter a valid email address' })
  email!: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  @MaxLength(20, { message: 'Password cannot exceed 20 characters' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{6,20}$/,
    {
      message:
        'Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character',
    },
  )
  password!: string;

  @IsBoolean({ message: 'You must accept the terms and conditions' })
  termsAndConditions!: boolean;

  @IsString()
  @Matches(/^\+(\d{1,3})?(\d{12,18})$/, {
    message: 'Phone number must start with "+" followed by digits',
  })
  @MaxLength(20, { message: 'Phone number cannot exceed 20 characters' })
  phoneNumber!: string;

  @IsString()
  @MinLength(10, { message: 'Address must be at least 10 characters' })
  @MaxLength(80, { message: 'Address cannot exceed 80 characters' })
  address!: string;

  @IsString({ message: 'Country is required' })
  countryOfResidence!: string;

  @IsString()
  @Matches(/^\d{11}$/, { message: 'BVN must be 11 digits' })
  bankVerificationNumber!: string;
}
