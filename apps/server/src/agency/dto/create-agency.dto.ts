import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAgencyDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  name: string;

  @IsString()
  @MaxLength(500)
  description?: string;
}