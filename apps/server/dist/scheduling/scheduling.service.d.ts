import { Queue } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';
export declare class SchedulingService {
    private readonly scheduleQueue;
    private prisma;
    constructor(scheduleQueue: Queue, prisma: PrismaService);
    addToQueue(scheduleId: string, delay?: number): Promise<void>;
    getQueueStatus(): Promise<{
        waiting: number;
        active: number;
        completed: number;
        failed: number;
    }>;
    pause(): Promise<void>;
    resume(): Promise<void>;
}
