import { Controller, Get } from '@nestjs/common';

@Controller('exchange')
export class ExchangeController {
  constructor() {}

  @Get()
  getHello(): string {
    // return this.appService.getHello();
    return 'Hello from Exchange Controller!';
  }
}
