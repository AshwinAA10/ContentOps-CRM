import { IsNotEmpty, IsEnum } from 'class-validator';
import { ScheduleStatus } from '../../../prisma/client';

export class UpdateScheduleStatusDto {
  @IsNotEmpty()
  @IsEnum(ScheduleStatus)
  status: ScheduleStatus;
}