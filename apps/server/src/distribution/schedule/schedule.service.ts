import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleStatusDto } from './dto/update-schedule-status.dto';


@Injectable()
export class ScheduleService {
  constructor(private prisma: PrismaService) {}

  async create(createScheduleDto: CreateScheduleDto) {
    return this.prisma.schedule.create({
      data: {
        ...(createScheduleDto as unknown as Prisma.ScheduleUncheckedCreateInput),
        deletedAt: null,
      },
    });
  }


  async findMany(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.ScheduleWhereUniqueInput;
    where?: Prisma.ScheduleWhereInput;
    orderBy?: Prisma.ScheduleOrderByWithRelationInput;
  }) {
    return this.prisma.schedule.findMany({
      where: { deletedAt: null },
      ...params,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findUnique(where: Prisma.ScheduleWhereUniqueInput) {
    return this.prisma.schedule.findUnique({
      where: { ...where, deletedAt: null },
    });
  }

  async updateStatus(id: string, updateScheduleStatusDto: UpdateScheduleStatusDto) {
    const schedule = await this.findUnique({ id });
    if (!schedule) {
      throw new Error(`Schedule with id ${id} not found`);
    }
    return this.prisma.schedule.update({
      where: { id },
      data: { status: updateScheduleStatusDto.status },
    });
  }

  async remove(id: string) {
    const schedule = await this.findUnique({ id });
    if (!schedule) {
      throw new Error(`Schedule with id ${id} not found`);
    }
    return this.prisma.schedule.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}