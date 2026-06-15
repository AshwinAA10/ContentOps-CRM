import { PrismaService } from '../../prisma/prisma.service';
import { CreateChannelDto } from './dto/create-channel.dto';
export declare class ChannelService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createChannelDto: CreateChannelDto): import("@prisma/client").Prisma.Prisma__ChannelClient<{
        agencyId: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: import("@prisma/client/runtime/library").JsonValue | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findMany(params: {
        skip?: number;
        take?: number;
        cursor?: Prisma.ChannelWhereUniqueInput;
        where?: Prisma.ChannelWhereInput;
        orderBy?: Prisma.ChannelOrderByWithRelationInput;
    }): import("@prisma/client").Prisma.PrismaPromise<{
        agencyId: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: import("@prisma/client/runtime/library").JsonValue | null;
    }[]>;
    findUnique(where: Prisma.ChannelWhereUniqueInput): import("@prisma/client").Prisma.Prisma__ChannelClient<{
        agencyId: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: import("@prisma/client/runtime/library").JsonValue | null;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    update(params: {
        where: Prisma.ChannelWhereUniqueInput;
        data: Prisma.ChannelUpdateInput;
    }): import("@prisma/client").Prisma.Prisma__ChannelClient<{
        agencyId: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: import("@prisma/client/runtime/library").JsonValue | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(where: Prisma.ChannelWhereUniqueInput): import("@prisma/client").Prisma.Prisma__ChannelClient<{
        agencyId: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        name: string;
        type: import("@prisma/client").$Enums.ChannelType;
        config: import("@prisma/client/runtime/library").JsonValue | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
