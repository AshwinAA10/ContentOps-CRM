import { IsNotEmpty, IsString, IsUrl, MaxLength, MinLength, IsOptional } from 'class-validator';
import { AssetType } from '../prisma/client';

export class CreateAssetDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name: string;

  @IsNotEmpty()
  type: AssetType;

  @IsNotEmpty()
  @IsUrl()
  url: string;

  @IsOptional()
  @IsString()
  dimensions?: string;

  @IsOptional()
  @IsString()
  duration?: string;

  @IsOptional()
  @IsString()
  fileSize?: string;
}