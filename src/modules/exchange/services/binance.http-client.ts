import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { FetchMarketDataError } from "../errors/fetch-market-data.error";

@Injectable()
export class BinanceHttpClient {
  constructor(private readonly httpService: HttpService) {}

  async fetchHistoricalData(symbol: string, interval: string, startTime: number = 0, endTime: number = Date.now()): Promise<any[]> {
    try {
      const response = await this.httpService.axiosRef.get(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&startTime=${startTime}&endTime=${endTime}`)
      return response.data;
    } catch (error) {
      throw FetchMarketDataError.withSymbol(symbol);
    }
  }
}