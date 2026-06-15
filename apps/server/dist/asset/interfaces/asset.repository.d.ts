import { Asset, Prisma } from '@prisma/client';
export interface AssetRepository {
    create(data: Prisma.AssetCreateInput): Promise<Asset>;
    findUnique(where: Prisma.AssetWhereUniqueInput): Promise<Asset | null>;
    findFirst(where: Prisma.AssetWhereInput): Promise<Asset | null>;
    findMany(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.AssetWhereUniqueInput;
        where?: Prisma.AssetWhereInput;
        orderBy?: Prisma.AssetOrderByWithRelationInput;
    }): Promise<Asset[]>;
    update(params: {
        where: Prisma.AssetWhereUniqueInput;
        data: Prisma.AssetUpdateInput;
    }): Promise<Asset>;
    remove(where: Prisma.AssetWhereUniqueInput): Promise<Asset>;
}
