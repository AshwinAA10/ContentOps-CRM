import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';


@Injectable()
export class ChannelService {
  constructor(private prisma: PrismaService) {}

  create(createChannelDto: CreateChannelDto) {
    return this.prisma.channel.create({
      data: createChannelDto as unknown as Prisma.ChannelUncheckedCreateInput,
    });
  }


  findMany(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.ChannelWhereUniqueInput;
    where?: Prisma.ChannelWhereInput;
    orderBy?: Prisma.ChannelOrderByWithRelationInput;
  }) {
    return this.prisma.channel.findMany(params);
  }

  findUnique(where: Prisma.ChannelWhereUniqueInput) {
    return this.prisma.channel.findUnique({ where });
  }

  update(params: {
    where: Prisma.ChannelWhereUniqueInput;
    data: UpdateChannelDto;
  }) {
    const { where, data } = params;
    return this.prisma.channel.update({
      where,
      data: data as unknown as Prisma.ChannelUncheckedUpdateInput,
    });
  }

  remove(where: Prisma.ChannelWhereUniqueInput) {
    return this.prisma.channel.delete({ where });
  }
}