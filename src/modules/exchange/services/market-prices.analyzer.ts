import { Injectable } from '@nestjs/common';
import { KlineDto } from '../dtos/kline.dto';
import { AnalyzedDataDto } from '../dtos/analyzed-data.dto';

@Injectable()
export class MarketPricesAnalyzer {
  analyze(data: KlineDto[]): AnalyzedDataDto {
    return {
      averagePrice:
        data.reduce((sum, item) => sum + parseFloat(item.closePrice), 0) /
        data.length,
      maxPrice: Math.max(...data.map((item) => parseFloat(item.highPrice))),
      minPrice: Math.min(...data.map((item) => parseFloat(item.lowPrice))),
    };
  }
}
