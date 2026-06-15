import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { AgencyModule } from './agency/agency.module';
import { UserModule } from './user/user.module';
import { AssetModule } from './asset/asset.module';
import { DistributionModule } from './distribution/distribution.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [
    AuthModule,
    AgencyModule,
    UserModule,
    AssetModule,
    DistributionModule,
    AnalyticsModule,
  ],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}