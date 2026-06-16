import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { GoogleYouTubeService } from './google-youtube.service';
import { MetaGraphService } from './meta-graph.service';
import { TikTokService } from './tiktok.service';
import { TokenEncryptionService } from './token-encryption.service';
import { PrismaService } from '../prisma/prisma.service';
import { IntegrationsController } from './integrations.controller';

@Module({
  imports: [HttpModule],
  controllers: [IntegrationsController],
  providers: [
    GoogleYouTubeService,
    MetaGraphService,
    TikTokService,
    TokenEncryptionService,
    PrismaService,
  ],
  exports: [
    GoogleYouTubeService,
    MetaGraphService,
    TikTokService,
    TokenEncryptionService,
  ],
})
export class IntegrationsModule {}