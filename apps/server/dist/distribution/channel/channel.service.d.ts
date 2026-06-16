import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
export declare class ChannelService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createChannelDto: CreateChannelDto): Prisma.Prisma__ChannelClient<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: Prisma.JsonValue | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        agencyId: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findMany(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.ChannelWhereUniqueInput;
        where?: Prisma.ChannelWhereInput;
        orderBy?: Prisma.ChannelOrderByWithRelationInput;
    }): Prisma.PrismaPromise<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: Prisma.JsonValue | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        agencyId: string;
    }[]>;
    findUnique(where: Prisma.ChannelWhereUniqueInput): Prisma.Prisma__ChannelClient<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: Prisma.JsonValue | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        agencyId: string;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    update(params: {
        where: Prisma.ChannelWhereUniqueInput;
        data: UpdateChannelDto;
    }): Prisma.Prisma__ChannelClient<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: Prisma.JsonValue | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        agencyId: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(where: Prisma.ChannelWhereUniqueInput): Prisma.Prisma__ChannelClient<{
        id: string;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: Prisma.JsonValue | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        agencyId: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
