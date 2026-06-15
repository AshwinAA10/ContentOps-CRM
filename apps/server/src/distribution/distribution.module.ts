import { Module } from '@nestjs/common';
import { ChannelController } from './channel/channel.controller';
import { ChannelService } from './channel/channel.service';
import { ScheduleController } from './schedule/schedule.controller';
import { ScheduleService } from './schedule/schedule.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [ChannelController, ScheduleController],
  providers: [ChannelService, ScheduleService, PrismaService],
})
export class DistributionModule {}