import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
@Processor('schedule-queue')
export class ScheduleProcessor extends WorkerHost {
  constructor(private prisma: PrismaService) {
    super();
  }

  async process(job: Job<{ scheduleId: string }>): Promise<void> {
    const { scheduleId } = job.data;
    // Mark schedule as processing
    await this.prisma.schedule.update({
      where: { id: scheduleId },
      data: {
        status: 'PROCESSING',
        lastProcessedAt: new Date(),
      },
    });
    // TODO: implement actual distribution logic per channel type
  }
}
