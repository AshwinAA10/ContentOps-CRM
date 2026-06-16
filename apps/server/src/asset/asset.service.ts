import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Asset } from '@prisma/client';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';

@Injectable()
export class AssetService {
  constructor(private prisma: PrismaService) {}

  async create(createAssetDto: CreateAssetDto): Promise<Asset> {
    return this.prisma.asset.create({
      data: {
        ...(createAssetDto as unknown as Prisma.AssetUncheckedCreateInput),
        deletedAt: null,
      },
    });
  }

  async findAll(): Promise<Asset[]> {
    return this.prisma.asset.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string): Promise<Asset | null> {
    return this.prisma.asset.findUnique({
      where: { id, deletedAt: null },
    });
  }

  async update(id: string, updateAssetDto: UpdateAssetDto): Promise<Asset> {
    const asset = await this.findOne(id);
    if (!asset) {
      throw new Error(`Asset with id ${id} not found`);
    }
    return this.prisma.asset.update({
      where: { id },
      data: updateAssetDto as unknown as Prisma.AssetUncheckedUpdateInput,
    });
  }

  async remove(id: string): Promise<Asset> {
    const asset = await this.findOne(id);
    if (!asset) {
      throw new Error(`Asset with id ${id} not found`);
    }
    return this.prisma.asset.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}