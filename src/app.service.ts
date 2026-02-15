import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!!!!!';
  }
  getHellWORLD(): string {
    return 'Hello World!';
  }
}
