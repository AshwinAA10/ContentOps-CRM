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
exports.ScheduleService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let ScheduleService = class ScheduleService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createScheduleDto) {
        return this.prisma.schedule.create({
            data: {
                ...createScheduleDto,
                deletedAt: null,
            },
        });
    }
    async findMany(params) {
        return this.prisma.schedule.findMany({
            where: { deletedAt: null },
            ...params,
            orderBy: { createdAt: 'desc' },
        });
    }
    async findUnique(where) {
        return this.prisma.schedule.findUnique({
            where: { ...where, deletedAt: null },
        });
    }
    async updateStatus(id, updateScheduleStatusDto) {
        const schedule = await this.findUnique({ id });
        if (!schedule) {
            throw new Error(`Schedule with id ${id} not found`);
        }
        return this.prisma.schedule.update({
            where: { id },
            data: { status: updateScheduleStatusDto.status },
        });
    }
    async remove(id) {
        const schedule = await this.findUnique({ id });
        if (!schedule) {
            throw new Error(`Schedule with id ${id} not found`);
        }
        return this.prisma.schedule.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
};
exports.ScheduleService = ScheduleService;
exports.ScheduleService = ScheduleService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ScheduleService);
//# sourceMappingURL=schedule.service.js.map