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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchedulingService = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const prisma_service_1 = require("../prisma/prisma.service");
let SchedulingService = class SchedulingService {
    constructor(scheduleQueue, prisma) {
        this.scheduleQueue = scheduleQueue;
        this.prisma = prisma;
    }
    async addToQueue(scheduleId, delay = 0) {
        const schedule = await this.prisma.schedule.findUnique({
            where: { id: scheduleId, deletedAt: null, isActive: true },
        });
        if (!schedule) {
            throw new Error(`Schedule with id ${scheduleId} not found or inactive`);
        }
        await this.scheduleQueue.add('process-schedule', { scheduleId }, { delay });
    }
    async getQueueStatus() {
        const [waiting, active, completed, failed] = await Promise.all([
            this.scheduleQueue.getWaitCount(),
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
    async pause() {
        await this.scheduleQueue.pause();
    }
    async resume() {
        await this.scheduleQueue.resume();
    }
};
exports.SchedulingService = SchedulingService;
exports.SchedulingService = SchedulingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)('schedule-queue')),
    __metadata("design:paramtypes", [typeof (_a = typeof bullmq_2.Queue !== "undefined" && bullmq_2.Queue) === "function" ? _a : Object, prisma_service_1.PrismaService])
], SchedulingService);
//# sourceMappingURL=scheduling.service.js.map