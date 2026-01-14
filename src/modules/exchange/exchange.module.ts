import { Module } from '@nestjs/common';
import { ExchangeController } from './controllers/exchange.controller';
import { BinanceHttpClient } from './services/binance.http-client';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [ExchangeController],
  providers: [BinanceHttpClient],
})
export class ExchangeModule {}
