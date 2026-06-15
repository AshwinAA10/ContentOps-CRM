"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let AnalyticsService = class AnalyticsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createAnalyticsSnapshotDto) {
        return this.prisma.analyticsSnapshot.create({
            data: createAnalyticsSnapshotDto,
        });
    }
    async findMany(params) {
        return this.prisma.analyticsSnapshot.findMany(params);
    }
    async findUnique(where) {
        return this.prisma.analyticsSnapshot.findUnique({ where });
    }
    async getSummary() {
        const [totalAgencies, totalUsers, totalAssets, totalChannels, totalSchedules, totalAnalyticsSnapshots,] = await Promise.all([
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
        const aggregated = await this.prisma.analyticsSnapshot.groupBy({
            by: ['scheduleId', 'metricName'],
            _sum: {
                metricValue: true,
            },
            orderBy: {
                scheduleId: 'asc',
            },
        });
        const result = aggregated.map((item) => ({
            scheduleId: item.scheduleId,
            metricName: item.metricName,
            totalValue: item._sum.metricValue || 0,
        }));
        return result;
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map