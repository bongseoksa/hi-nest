import { Injectable } from '@nestjs/common';

/**
 * @Injectable 데코레이터는 NestJS에서 의존성 주입을 위해 사용되는 데코레이터입니다.
 * service 파일은 비즈니스 로직을 처리하는 서비스 클래스를 정의할 때 사용됩니다.
 */
@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  sayHi(): string {
    return 'Hello, Everyone!';
  }
}
