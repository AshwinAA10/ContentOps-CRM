import { ChannelService } from './channel.service';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
export declare class ChannelController {
    private readonly channelService;
    constructor(channelService: ChannelService);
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
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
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
    findOne(id: string): import("@prisma/client").Prisma.Prisma__ChannelClient<{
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
    update(id: string, updateChannelDto: UpdateChannelDto): import("@prisma/client").Prisma.Prisma__ChannelClient<{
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
    remove(id: string): import("@prisma/client").Prisma.Prisma__ChannelClient<{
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
