import { Module } from '@nestjs/common';
import { ExchangeController } from './controllers/exchange.controller';

@Module({
  imports: [],
  controllers: [ExchangeController],
  providers: [],
})
export class ExchangeModule {}
