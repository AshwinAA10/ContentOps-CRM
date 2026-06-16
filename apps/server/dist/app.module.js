"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const agency_module_1 = require("./agency/agency.module");
const user_module_1 = require("./user/user.module");
const asset_module_1 = require("./asset/asset.module");
const distribution_module_1 = require("./distribution/distribution.module");
const analytics_module_1 = require("./analytics/analytics.module");
const scheduling_module_1 = require("./scheduling/scheduling.module");
const integrations_module_1 = require("./integrations/integrations.module");
const prisma_service_1 = require("./prisma/prisma.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            auth_module_1.AuthModule,
            agency_module_1.AgencyModule,
            user_module_1.UserModule,
            asset_module_1.AssetModule,
            distribution_module_1.DistributionModule,
            analytics_module_1.AnalyticsModule,
            scheduling_module_1.SchedulingModule,
            integrations_module_1.IntegrationsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService, prisma_service_1.PrismaService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map