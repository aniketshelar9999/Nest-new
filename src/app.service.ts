import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!!!!!';
  }
  getHelloWorldTwo(): string {
    return 'Hello World!!!!! ';
  }
  getHelloWorlThree(): string {
    return 'Hello World!!!!! ';
  }
}
