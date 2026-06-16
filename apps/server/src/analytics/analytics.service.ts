import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async create(createAnalyticsSnapshotDto: any) {
    return this.prisma.analyticsSnapshot.create({
      data: createAnalyticsSnapshotDto,
    });
  }

  async findMany(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.AnalyticsSnapshotWhereUniqueInput;
    where?: Prisma.AnalyticsSnapshotWhereInput;
    orderBy?: Prisma.AnalyticsSnapshotOrderByWithRelationInput;
  }) {
    return this.prisma.analyticsSnapshot.findMany(params);
  }

  async findUnique(where: Prisma.AnalyticsSnapshotWhereUniqueInput) {
    return this.prisma.analyticsSnapshot.findUnique({ where });
  }

  async getSummary() {
    const [
      totalAgencies,
      totalUsers,
      totalAssets,
      totalChannels,
      totalSchedules,
      totalAnalyticsSnapshots,
    ] = await Promise.all([
      this.prisma.agency.count({ where: { deletedAt: null } }),
      this.prisma.user.count({ where: { deletedAt: null } }),
      this.prisma.asset.count({ where: { deletedAt: null } }),
      this.prisma.channel.count({ where: { deletedAt: null } }),
      this.prisma.schedule.count({ where: { deletedAt: null } }),
      this.prisma.analyticsSnapshot.count(),
    ]);

    return {
      totalAgencies,
      totalUsers,
      totalAssets,
      totalChannels,
      totalSchedules,
      totalAnalyticsSnapshots,
    };
  }

  async getKPIAggregation() {
    // Group by scheduleId and metricName, summing metricValue
    const aggregated = await this.prisma.analyticsSnapshot.groupBy({
      by: ['scheduleId', 'metricName'],
      _sum: {
        metricValue: true,
      },
      orderBy: {
        scheduleId: 'asc',
      },
    });

    // Format the result for easier consumption
    const result = aggregated.map((item) => ({
      scheduleId: item.scheduleId,
      metricName: item.metricName,
      totalValue: item._sum.metricValue || 0,
    }));

    return result;
  }
}