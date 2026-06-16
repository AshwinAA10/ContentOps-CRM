import { IsString, IsUrl, MaxLength, MinLength, IsOptional, IsNumber, IsInt } from 'class-validator';
import { AssetType } from '@prisma/client';

export class UpdateAssetDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name?: string;

  @IsOptional()
  type?: AssetType;

  @IsOptional()
  @IsUrl()
  url?: string;

  @IsOptional()
  @IsString()
  dimensions?: string;

  @IsOptional()
  @IsInt()
  duration?: number;

  @IsOptional()
  @IsNumber()
  fileSize?: number;
}