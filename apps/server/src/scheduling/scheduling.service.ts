import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SchedulingService {
  constructor(
    @InjectQueue('schedule-queue') private readonly scheduleQueue: Queue,
    private prisma: PrismaService,
  ) {}

  /**
   * Add a schedule to the queue for processing
   * @param scheduleId The ID of the schedule to process
   * @param delay Optional delay in milliseconds (default: 0)
   */
  async addToQueue(scheduleId: string, delay: number = 0): Promise<void> {
    // Verify the schedule exists and is active and not deleted
    const schedule = await this.prisma.schedule.findUnique({
      where: { id: scheduleId, deletedAt: null, isActive: true },
    });

    if (!schedule) {
      throw new Error(`Schedule with id ${scheduleId} not found or inactive`);
    }

    // Add job to the queue
    await this.scheduleQueue.add('process-schedule', { scheduleId }, { delay });
  }

  /**
   * Get the queue status (for monitoring)
   */
  async getQueueStatus() {
    const [waiting, active, completed, failed] = await Promise.all([
      this.scheduleQueue.getWaitingCount(),
      this.scheduleQueue.getActiveCount(),
      this.scheduleQueue.getCompletedCount(),
      this.scheduleQueue.getFailedCount(),
    ]);

    return {
      waiting,
      active,
      completed,
      failed,
    };
  }

  /**
   * Pause the queue
   */
  async pause() {
    await this.scheduleQueue.pause();
  }

  /**
   * Resume the queue
   */
  async resume() {
    await this.scheduleQueue.resume();
  }
}