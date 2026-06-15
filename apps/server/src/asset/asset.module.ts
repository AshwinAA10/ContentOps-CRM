import { Module } from '@nestjs/common';
import { AssetService } from './asset.service';
import { AssetController } from './asset.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [AssetService, PrismaService],
  controllers: [AssetController],
  exports: [AssetService],
})
export class AssetModule {}