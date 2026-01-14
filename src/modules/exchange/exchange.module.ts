import { Module } from '@nestjs/common';
import { ExchangeController } from './controllers/exchange.controller';
import { BinanceHttpClient } from './services/binance.http-client';
import { HttpModule } from '@nestjs/axios';
import { MarketPricesAnalyzer } from './services/market-prices.analyzer';

@Module({
  imports: [HttpModule],
  controllers: [ExchangeController],
  providers: [BinanceHttpClient, MarketPricesAnalyzer],
})
export class ExchangeModule {}
