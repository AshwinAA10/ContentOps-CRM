import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ChannelService } from './channel.service';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { Roles } from '../../auth/roles.decorator';
import { Role } from '@prisma/client';
import { RolesGuard } from '../../auth/roles.guard';

@Controller('channels')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ChannelController {
  constructor(private readonly channelService: ChannelService) {}

  @Post()
  @Roles(Role.ADMIN)
  create(@Body() createChannelDto: CreateChannelDto) {
    return this.channelService.create(createChannelDto);
  }

  @Get()
  findAll() {
    return this.channelService.findMany({});
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.channelService.findUnique({ id });
  }

  @Patch(':id')
  @Roles(Role.ADMIN)
  update(@Param('id') id: string, @Body() updateChannelDto: UpdateChannelDto) {
    return this.channelService.update({
      where: { id },
      data: updateChannelDto,
    });
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id') id: string) {
    return this.channelService.remove({ id });
  }
}