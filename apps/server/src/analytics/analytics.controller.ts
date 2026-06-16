import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { CreateAnalyticsSnapshotDto } from './dto/create-analytics-snapshot.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';
import { RolesGuard } from '../auth/roles.guard';

@Controller('analytics')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post()
  @Roles(Role.ADMIN, Role.CREATOR)
  create(@Body() createAnalyticsSnapshotDto: CreateAnalyticsSnapshotDto) {
    return this.analyticsService.create(createAnalyticsSnapshotDto);
  }

  // Static routes MUST come before :id to avoid NestJS routing :id matching 'summary'/'kpi'
  @Get('summary')
  @Roles(Role.ADMIN, Role.CREATOR, Role.EDITOR)
  async getSummary() {
    return this.analyticsService.getSummary();
  }

  @Get('kpi')
  @Roles(Role.ADMIN, Role.CREATOR, Role.EDITOR)
  async getKPIAggregation() {
    return this.analyticsService.getKPIAggregation();
  }

  @Get()
  findAll() {
    return this.analyticsService.findMany({});
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.analyticsService.findUnique({ id });
  }
}