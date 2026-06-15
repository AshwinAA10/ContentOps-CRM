import { PrismaService } from '../prisma/prisma.service';
import { Asset } from '@prisma/client';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
export declare class AssetService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createAssetDto: CreateAssetDto): Promise<Asset>;
    findAll(): Promise<Asset[]>;
    findOne(id: string): Promise<Asset | null>;
    update(id: string, updateAssetDto: UpdateAssetDto): Promise<Asset>;
    remove(id: string): Promise<Asset>;
}
