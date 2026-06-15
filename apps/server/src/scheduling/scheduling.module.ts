import { Module } from '@nestjs/common';
import { BullsModule } from '@nestjs/bullmq';
import { ConfigService } from '@nestjs/config';
import { SchedulingService } from './scheduling.service';
import { ScheduleProcessor } from './schedule.processor';
import { ScheduleCron } from './schedule.cron';

@Module({
  imports: [
    BullsModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        connection: {
          host: config.get<string>('REDIS_HOST', 'localhost'),
          port: config.get<number>('REDIS_PORT', 6379),
          // Optionally, you can use a URL
          // url: config.get<string>('REDIS_URL'),
        },
      }),
    }),
    BullsModule.registerQueue({
      name: 'schedule-queue',
    }),
  ],
  providers: [SchedulingService, ScheduleProcessor, ScheduleCron],
  exports: [SchedulingService],
})
export class SchedulingModule {}