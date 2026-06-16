import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
export declare class AnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createAnalyticsSnapshotDto: any): Promise<{
        id: string;
        metricName: string;
        metricValue: number;
        recordedAt: Date;
        scheduleId: string;
    }>;
    findMany(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.AnalyticsSnapshotWhereUniqueInput;
        where?: Prisma.AnalyticsSnapshotWhereInput;
        orderBy?: Prisma.AnalyticsSnapshotOrderByWithRelationInput;
    }): Promise<{
        id: string;
        metricName: string;
        metricValue: number;
        recordedAt: Date;
        scheduleId: string;
    }[]>;
    findUnique(where: Prisma.AnalyticsSnapshotWhereUniqueInput): Promise<{
        id: string;
        metricName: string;
        metricValue: number;
        recordedAt: Date;
        scheduleId: string;
    } | null>;
    getSummary(): Promise<{
        totalAgencies: number;
        totalUsers: number;
        totalAssets: number;
        totalChannels: number;
        totalSchedules: number;
        totalAnalyticsSnapshots: number;
    }>;
    getKPIAggregation(): Promise<{
        scheduleId: string;
        metricName: string;
        totalValue: number;
    }[]>;
}
