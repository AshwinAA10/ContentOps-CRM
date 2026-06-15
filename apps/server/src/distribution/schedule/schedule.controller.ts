import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ScheduleService } from './schedule.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleStatusDto } from './dto/update-schedule-status.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { Roles } from '../../auth/roles.decorator';
import { Role } from '@prisma/client';
import { RolesGuard } from '../../auth/roles.guard';

@Controller('schedules')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ScheduleController {
  constructor(private readonly scheduleService: ScheduleService) {}

  @Post()
  @Roles(Role.ADMIN, Role.CREATOR)
  create(@Body() createScheduleDto: CreateScheduleDto) {
    return this.scheduleService.create(createScheduleDto);
  }

  @Get()
  findAll() {
    return this.scheduleService.findMany({});
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.scheduleService.findUnique({ id });
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.CREATOR, Role.EDITOR)
  updateStatus(@Param('id') id: string, @Body() updateScheduleStatusDto: UpdateScheduleStatusDto) {
    return this.scheduleService.updateStatus(id, updateScheduleStatusDto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id') id: string) {
    return this.scheduleService.remove(id);
  }
}