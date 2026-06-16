import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SchedulingService } from './scheduling.service';

@Injectable()
export class ScheduleCron {
  constructor(
    private prisma: PrismaService,
    private schedulingService: SchedulingService,
  ) {}

  // TODO: use @nestjs/schedule @Cron decorator to enqueue pending schedules periodically
  async enqueueDueSchedules(): Promise<void> {
    const now = new Date();
    const dueSchedules = await this.prisma.schedule.findMany({
      where: {
        status: 'PENDING',
        isActive: true,
        deletedAt: null,
        startTime: { lte: now },
      },
    });
    for (const schedule of dueSchedules) {
      await this.schedulingService.addToQueue(schedule.id);
    }
  }
}
