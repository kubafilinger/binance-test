import { Controller, Get, HttpException, Query } from '@nestjs/common';
import { BinanceHttpClient } from '../services/binance.http-client';
import { FetchMarketDataError } from '../errors/fetch-market-data.error';
import { GetHistoricalDataDto } from '../dtos/get-historical-data.dto';
import { MarketPricesAnalyzer } from '../services/market-prices.analyzer';

@Controller('exchange')
export class ExchangeController {
  constructor(
    private readonly binanceHttpClient: BinanceHttpClient,
    private readonly marketAnalyzer: MarketPricesAnalyzer,
  ) {}

  @Get('historical-data')
  async getHistoricalMarketData(@Query() queryParams: GetHistoricalDataDto) {
    try {
      const { symbol, interval, startTime, endTime } = queryParams;
      return await this.binanceHttpClient.fetchHistoricalData(
        symbol,
        interval,
        startTime?.getTime(),
        endTime?.getTime(),
      );
    } catch (error) {
      if (error instanceof FetchMarketDataError) {
        throw new HttpException(error.message, 400);
      }

      throw new HttpException('An unexpected error occurred :(', 500);
    }
  }

  @Get('historical-data/analyze')
  async analyzeHistoricalMarketData(
    @Query() queryParams: GetHistoricalDataDto,
  ) {
    try {
      const { symbol, interval, startTime, endTime } = queryParams;
      const response = await this.binanceHttpClient.fetchHistoricalData(
        symbol,
        interval,
        startTime?.getTime(),
        endTime?.getTime(),
      );
      return this.marketAnalyzer.analyze(response);
    } catch (error) {
      if (error instanceof FetchMarketDataError) {
        throw new HttpException(error.message, 400);
      }

      throw new HttpException('An unexpected error occurred :(', 500);
    }
  }
}
