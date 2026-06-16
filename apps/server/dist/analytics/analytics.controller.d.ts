import { AnalyticsService } from './analytics.service';
import { CreateAnalyticsSnapshotDto } from './dto/create-analytics-snapshot.dto';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    create(createAnalyticsSnapshotDto: CreateAnalyticsSnapshotDto): Promise<{
        id: string;
        metricName: string;
        metricValue: number;
        recordedAt: Date;
        scheduleId: string;
    }>;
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
    findAll(): Promise<{
        id: string;
        metricName: string;
        metricValue: number;
        recordedAt: Date;
        scheduleId: string;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        metricName: string;
        metricValue: number;
        recordedAt: Date;
        scheduleId: string;
    } | null>;
}
