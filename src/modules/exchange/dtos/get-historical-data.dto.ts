import { IsDate, IsOptional, IsString } from "class-validator";

export class GetHistoricalDataDto {
  @IsString()
  symbol: string;

  @IsString()
  interval: string;
  
  @IsDate()
  @IsOptional()
  startTime?: Date;
  
  @IsDate()
  @IsOptional()
  endTime?: Date;
} 