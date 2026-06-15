import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateAnalyticsSnapshotDto {
  @IsNotEmpty()
  @IsString()
  metricName: string;

  @IsNotEmpty()
  @IsNumber()
  metricValue: number;

  @IsNotEmpty()
  @IsString()
  scheduleId: string;

  @IsOptional()
  @IsString()
  recordedAt?: string;
}