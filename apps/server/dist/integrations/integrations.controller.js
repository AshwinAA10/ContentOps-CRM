"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntegrationsController = void 0;
const common_1 = require("@nestjs/common");
const google_youtube_service_1 = require("./google-youtube.service");
const meta_graph_service_1 = require("./meta-graph.service");
const tiktok_service_1 = require("./tiktok.service");
let IntegrationsController = class IntegrationsController {
    constructor(googleYouTubeService, metaGraphService, tiktokService) {
        this.googleYouTubeService = googleYouTubeService;
        this.metaGraphService = metaGraphService;
        this.tiktokService = tiktokService;
    }
    async googleCallback(code, state, error) {
        if (error) {
            return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=google&message=${encodeURIComponent(error)}`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
        try {
            await this.googleYouTubeService.handleCallback(code, state);
            return { url: `${process.env.FRONTEND_URL}/integrations/success?provider=google`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
        catch (err) {
            return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=google&message=${encodeURIComponent(err.message)}`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
    }
    async metaCallback(code, state, error, errorReason, errorDescription) {
        if (error) {
            const message = errorDescription || errorReason || error;
            return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=meta&message=${encodeURIComponent(message)}`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
        try {
            await this.metaGraphService.handleCallback(code, state);
            return { url: `${process.env.FRONTEND_URL}/integrations/success?provider=meta`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
        catch (err) {
            return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=meta&message=${encodeURIComponent(err.message)}`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
    }
    async tiktokCallback(code, state, error, errorDescription) {
        if (error) {
            const message = errorDescription || error;
            return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=tiktok&message=${encodeURIComponent(message)}`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
        try {
            await this.tiktokService.handleCallback(code, state);
            return { url: `${process.env.FRONTEND_URL}/integrations/success?provider=tiktok`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
        catch (err) {
            return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=tiktok&message=${encodeURIComponent(err.message)}`, statusCode: common_1.HttpStatus.TEMPORARY_REDIRECT };
        }
    }
};
exports.IntegrationsController = IntegrationsController;
__decorate([
    (0, common_1.Get)('google/callback'),
    (0, common_1.Redirect)(),
    __param(0, (0, common_1.Query)('code')),
    __param(1, (0, common_1.Query)('state')),
    __param(2, (0, common_1.Query)('error')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], IntegrationsController.prototype, "googleCallback", null);
__decorate([
    (0, common_1.Get)('meta/callback'),
    (0, common_1.Redirect)(),
    __param(0, (0, common_1.Query)('code')),
    __param(1, (0, common_1.Query)('state')),
    __param(2, (0, common_1.Query)('error')),
    __param(3, (0, common_1.Query)('error_reason')),
    __param(4, (0, common_1.Query)('error_description')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], IntegrationsController.prototype, "metaCallback", null);
__decorate([
    (0, common_1.Get)('tiktok/callback'),
    (0, common_1.Redirect)(),
    __param(0, (0, common_1.Query)('code')),
    __param(1, (0, common_1.Query)('state')),
    __param(2, (0, common_1.Query)('error')),
    __param(3, (0, common_1.Query)('error_description')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], IntegrationsController.prototype, "tiktokCallback", null);
exports.IntegrationsController = IntegrationsController = __decorate([
    (0, common_1.Controller)('integrations'),
    __metadata("design:paramtypes", [google_youtube_service_1.GoogleYouTubeService,
        meta_graph_service_1.MetaGraphService,
        tiktok_service_1.TikTokService])
], IntegrationsController);
//# sourceMappingURL=integrations.controller.js.map