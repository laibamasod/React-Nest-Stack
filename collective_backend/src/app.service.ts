import { Injectable } from '@nestjs/common';
// providers are services that can be injected into other services or controllers
@Injectable()
export class AppService {
  get(userId: string): string {
    return 'Access Resource using userId: ' + userId;
  }
}
