import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAgencyDto } from './dto/create-agency.dto';
import { UpdateAgencyDto } from './dto/update-agency.dto';

@Injectable()
export class AgencyService {
  constructor(private prisma: PrismaService) {}

  create(createAgencyDto: CreateAgencyDto) {
    return this.prisma.agency.create({
      data: createAgencyDto,
    });
  }

  findAll() {
    return this.prisma.agency.findMany({
      where: { deletedAt: null },
    });
  }

  findOne(id: string) {
    return this.prisma.agency.findUnique({
      where: { id, deletedAt: null },
    });
  }

  update(id: string, updateAgencyDto: UpdateAgencyDto) {
    return this.prisma.agency.update({
      where: { id },
      data: updateAgencyDto,
    });
  }

  remove(id: string) {
    return this.prisma.agency.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}