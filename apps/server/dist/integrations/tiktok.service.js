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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TikTokService = void 0;
const common_1 = require("@nestjs/common");
const token_encryption_service_1 = require("./token-encryption.service");
const prisma_service_1 = require("../prisma/prisma.service");
let TikTokService = class TikTokService {
    constructor(http, tokenEncryption, prisma) {
        this.http = http;
        this.tokenEncryption = tokenEncryption;
        this.prisma = prisma;
        this.AUTH_URL = 'https://www.tiktok.com/v2/auth/authorize/';
        this.TOKEN_URL = 'https://open.tiktokapis.com/v2/oauth/token/';
        this.REVOKE_URL = 'https://open.tiktokapis.com/v2/oauth/revoke/';
        this.SCOPES = [
            'user.info.basic',
            'video.upload',
            'video.publish',
        ];
    }
    getOAuthUrl(state, agencyId, userId) {
        const params = new URLSearchParams({
            client_key: process.env.TIKTOK_CLIENT_KEY || '',
            redirect_uri: `${process.env.BASE_URL}/integrations/tiktok/callback`,
            scope: this.SCOPES.join(','),
            response_type: 'code',
            state: JSON.stringify({ agencyId, userId }),
        });
        return `${this.AUTH_URL}?${params.toString()}`;
    }
    async handleCallback(code, state) {
        let parsedState;
        try {
            parsedState = JSON.parse(state);
        }
        catch (e) {
            throw new common_1.HttpException('Invalid state parameter', common_1.HttpStatus.BAD_REQUEST);
        }
        const { agencyId, userId } = parsedState;
        const tokenResponse = await this.http.axiosRef.post(this.TOKEN_URL, {
            client_key: process.env.TIKTOK_CLIENT_KEY,
            client_secret: process.env.TIKTOK_CLIENT_SECRET,
            code,
            grant_type: 'authorization_code',
            redirect_uri: `${process.env.BASE_URL}/integrations/tiktok/callback`,
        });
        const { access_token, refresh_token, expires_in, scope, token_type } = tokenResponse.data;
        const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(access_token);
        const { iv: refreshIv, encryptedData: refreshEncrypted, tag: refreshTag } = this.tokenEncryption.encrypt(refresh_token);
        let connectedAccount = await this.prisma.connectedAccount.findFirst({
            where: {
                userId,
                agencyId,
                provider: 'tiktok',
            },
        });
        if (connectedAccount) {
            connectedAccount = await this.prisma.connectedAccount.update({
                where: { id: connectedAccount.id },
                data: {
                    accessToken: accessEncrypted,
                    accessTokenIv: accessIv,
                    accessTokenTag: accessTag,
                    refreshToken: refreshEncrypted,
                    refreshTokenIv: refreshIv,
                    refreshTokenTag: refreshTag,
                    tokenType,
                    expiresAt: new Date(Date.now() + expires_in * 1000),
                    scope,
                    updatedAt: new Date(),
                },
            });
        }
        else {
            connectedAccount = await this.prisma.connectedAccount.create({
                data: {
                    userId,
                    agencyId,
                    provider: 'tiktok',
                    accessToken: accessEncrypted,
                    accessTokenIv: accessIv,
                    accessTokenTag: accessTag,
                    refreshToken: refreshEncrypted,
                    refreshTokenIv: refreshIv,
                    refreshTokenTag: refreshTag,
                    tokenType,
                    expiresAt: new Date(Date.now() + expires_in * 1000),
                    scope,
                },
            });
        }
    }
    async refreshToken(accountId) {
        const account = await this.prisma.connectedAccount.findUnique({
            where: { id: accountId },
        });
        if (!account || account.provider !== 'tiktok') {
            throw new common_1.HttpException('Invalid or non-TikTok connected account', common_1.HttpStatus.BAD_REQUEST);
        }
        const refreshToken = this.tokenEncryption.decrypt(account.refreshTokenIv, account.refreshToken, account.refreshTokenTag);
        const tokenResponse = await this.http.axiosRef.post(this.TOKEN_URL, {
            client_key: process.env.TIKTOK_CLIENT_KEY,
            client_secret: process.env.TIKTOK_CLIENT_SECRET,
            grant_type: 'refresh_token',
            refresh_token: refreshToken,
        });
        const { access_token, expires_in, scope, token_type } = tokenResponse.data;
        const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(access_token);
        await this.prisma.connectedAccount.update({
            where: { id: accountId },
            data: {
                accessToken: accessEncrypted,
                accessTokenIv: accessIv,
                accessTokenTag: accessTag,
                tokenType,
                expiresAt: new Date(Date.now() + expires_in * 1000),
                updatedAt: new Date(),
            },
        });
    }
    async revokeToken(accountId) {
        const account = await this.prisma.connectedAccount.findUnique({
            where: { id: accountId },
        });
        if (!account || account.provider !== 'tiktok') {
            throw new common_1.HttpException('Invalid or non-TikTok connected account', common_1.HttpStatus.BAD_REQUEST);
        }
        const accessToken = this.tokenEncryption.decrypt(account.accessTokenIv, account.accessToken, account.accessTokenTag);
        await this.http.axiosRef.post(this.REVOKE_URL, {
            client_key: process.env.TIKTOK_CLIENT_KEY,
            client_secret: process.env.TIKTOK_CLIENT_SECRET,
            token: accessToken,
        });
        await this.prisma.connectedAccount.delete({
            where: { id: accountId },
        });
    }
    getAccessToken(accountId) {
        const account = this.prisma.connectedAccount.findUnique({
            where: { id: accountId },
        });
        if (!account || account.provider !== 'tiktok') {
            throw new Error('Invalid or non-TikTok connected account');
        }
        return this.tokenEncryption.decrypt(account.accessTokenIv, account.accessToken, account.accessTokenTag);
    }
};
exports.TikTokService = TikTokService;
exports.TikTokService = TikTokService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof common_1.HttpService !== "undefined" && common_1.HttpService) === "function" ? _a : Object, token_encryption_service_1.TokenEncryptionService,
        prisma_service_1.PrismaService])
], TikTokService);
//# sourceMappingURL=tiktok.service.js.map