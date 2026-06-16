"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntegrationsModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const google_youtube_service_1 = require("./google-youtube.service");
const meta_graph_service_1 = require("./meta-graph.service");
const tiktok_service_1 = require("./tiktok.service");
const token_encryption_service_1 = require("./token-encryption.service");
const prisma_service_1 = require("../prisma/prisma.service");
const integrations_controller_1 = require("./integrations.controller");
let IntegrationsModule = class IntegrationsModule {
};
exports.IntegrationsModule = IntegrationsModule;
exports.IntegrationsModule = IntegrationsModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule],
        controllers: [integrations_controller_1.IntegrationsController],
        providers: [
            google_youtube_service_1.GoogleYouTubeService,
            meta_graph_service_1.MetaGraphService,
            tiktok_service_1.TikTokService,
            token_encryption_service_1.TokenEncryptionService,
            prisma_service_1.PrismaService,
        ],
        exports: [
            google_youtube_service_1.GoogleYouTubeService,
            meta_graph_service_1.MetaGraphService,
            tiktok_service_1.TikTokService,
            token_encryption_service_1.TokenEncryptionService,
        ],
    })
], IntegrationsModule);
//# sourceMappingURL=integrations.module.js.map