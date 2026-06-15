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
exports.AssetService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let AssetService = class AssetService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createAssetDto) {
        return this.prisma.asset.create({
            data: {
                ...createAssetDto,
                deletedAt: null,
            },
        });
    }
    async findAll() {
        return this.prisma.asset.findMany({
            where: { deletedAt: null },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        return this.prisma.asset.findUnique({
            where: { id, deletedAt: null },
        });
    }
    async update(id, updateAssetDto) {
        const asset = await this.findOne(id);
        if (!asset) {
            throw new Error(`Asset with id ${id} not found`);
        }
        return this.prisma.asset.update({
            where: { id },
            data: updateAssetDto,
        });
    }
    async remove(id) {
        const asset = await this.findOne(id);
        if (!asset) {
            throw new Error(`Asset with id ${id} not found`);
        }
        return this.prisma.asset.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
};
exports.AssetService = AssetService;
exports.AssetService = AssetService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AssetService);
//# sourceMappingURL=asset.service.js.map