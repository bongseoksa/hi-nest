import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

/**
 * @Controller 데코레이터는 express의 Router와 유사한 역할을 합니다.
 * @Controller 데코레이터는 NestJS에서 컨트롤러를 정의하는 데 사용되는 데코레이터입니다.
 * 컨트롤러는 클라이언트의 요청을 처리하고, 응답을 반환하는 역할을 합니다.
 * @Controller 데코레이터는 클래스에 적용되며, 해당 클래스가 컨트롤러임을 나타냅니다.
 * 컨트롤러 클래스 내부에는 라우트 핸들러 메서드가 정의되며, 각 메서드는 특정 HTTP 요청에 대한 처리를 담당합니다.
 */
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Get 데코레이터
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // 사용처에서 @Get('/hello') 경로(ex. http://localhost:3000/hello)를 호출하면 sayHello() 메서드가 실행됩니다.
  @Get('/hello')
  sayHello(): string {
    return this.appService.sayHi();
  }
}
