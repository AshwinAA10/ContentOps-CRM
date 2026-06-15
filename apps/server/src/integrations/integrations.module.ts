import { Module } from '@nestjs/common';
import { GoogleYouTubeService } from './google-youtube.service';
import { MetaGraphService } from './meta-graph.service';
import { TikTokService } from './tiktok.service';
import { TokenEncryptionService } from './token-encryption.service';

@Module({
  providers: [
    GoogleYouTubeService,
    MetaGraphService,
    TikTokService,
    TokenEncryptionService,
  ],
  exports: [
    GoogleYouTubeService,
    MetaGraphService,
    TikTokService,
    TokenEncryptionService,
  ],
})
export class IntegrationsModule {}