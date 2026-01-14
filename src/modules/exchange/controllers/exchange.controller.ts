import { Controller, Get, Query, Res } from '@nestjs/common';
import { BinanceHttpClient } from '../services/binance.http-client';
import { FetchMarketDataError } from '../errors/fetch-market-data.error';
import type { Response } from 'express';
import { GetHistoricalDataDto } from '../dtos/get-historical-data.dto';

@Controller('exchange')
export class ExchangeController {
  constructor(private readonly binanceHttpClient: BinanceHttpClient) {}

  @Get('historical-data')
  async getHistoricalMarketData(
    @Query() queryParams: GetHistoricalDataDto
  ) {
    try {
      const { symbol, interval, startTime, endTime } = queryParams;
      return await this.binanceHttpClient.fetchHistoricalData(symbol, interval, startTime?.getTime(), endTime?.getTime());
    } catch (error) {
      if (error instanceof FetchMarketDataError) {
        // return res.status(400).json({ error: error.message });
      }

      // return res.status(500).json({ error: 'An unexpected error occurred :(' });
    }
  }
}
