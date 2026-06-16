import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { AgencyModule } from './agency/agency.module';
import { UserModule } from './user/user.module';
import { AssetModule } from './asset/asset.module';
import { DistributionModule } from './distribution/distribution.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { SchedulingModule } from './scheduling/scheduling.module';
import { IntegrationsModule } from './integrations/integrations.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [
    // Load .env globally — must be first so all modules can access ConfigService
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    AgencyModule,
    UserModule,
    AssetModule,
    DistributionModule,
    AnalyticsModule,
    SchedulingModule,
    IntegrationsModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}