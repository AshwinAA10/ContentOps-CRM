import { Agency, Prisma } from '@prisma/client';
export interface AgencyRepository {
    create(data: Prisma.AgencyCreateInput): Promise<Agency>;
    findUnique(where: Prisma.AgencyWhereUniqueInput): Promise<Agency | null>;
    findFirst(where: Prisma.AgencyWhereInput): Promise<Agency | null>;
    findMany(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.AgencyWhereUniqueInput;
        where?: Prisma.AgencyWhereInput;
        orderBy?: Prisma.AgencyOrderByWithRelationInput;
    }): Promise<Agency[]>;
    update(params: {
        where: Prisma.AgencyWhereUniqueInput;
        data: Prisma.AgencyUpdateInput;
    }): Promise<Agency>;
    remove(where: Prisma.AgencyWhereUniqueInput): Promise<Agency>;
}
