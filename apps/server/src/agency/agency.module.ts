import { Module } from '@nestjs/common';
import { AgencyService } from './agency.service';
import { AgencyController } from './agency.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [AgencyService, PrismaService],
  controllers: [AgencyController],
  exports: [AgencyService],
})
export class AgencyModule {}