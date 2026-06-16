import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigService } from '@nestjs/config';
import { SchedulingService } from './scheduling.service';
import { ScheduleProcessor } from './schedule.processor';
import { ScheduleCron } from './schedule.cron';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        connection: {
          host: config.get<string>('REDIS_HOST', 'localhost'),
          port: config.get<number>('REDIS_PORT', 6379),
        },
      }),
    }),
    BullModule.registerQueue({
      name: 'schedule-queue',
    }),
  ],
  providers: [SchedulingService, ScheduleProcessor, ScheduleCron, PrismaService],
  exports: [SchedulingService],
})
export class SchedulingModule {}