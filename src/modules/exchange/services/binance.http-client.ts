import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { FetchMarketDataError } from "../errors/fetch-market-data.error";
import { plainToInstance } from "class-transformer";
import { KlineDto } from "../dtos/kline.dto";
import { validate } from "class-validator";
import { mapArraytoObject } from "src/helpers/array.mapper";
import { zipObject } from 'lodash';


@Injectable()
export class BinanceHttpClient {
  constructor(private readonly httpService: HttpService) {}

  async fetchHistoricalData(symbol: string, interval: string, startTime: number = 0, endTime: number = Date.now()): Promise<KlineDto[]> {
    try {
      const response = await this.httpService.axiosRef.get(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&startTime=${startTime}&endTime=${endTime}`)
      const dtos: KlineDto[] = [];
      const keys = Object.keys(new KlineDto());

      response.data.map((kline: any, index: number) => {
        dtos.push(zipObject<KlineDto>(keys, kline) as KlineDto);
      })

      return dtos;
    } catch (error) {
      throw FetchMarketDataError.withSymbol(symbol);
    }
  }
}