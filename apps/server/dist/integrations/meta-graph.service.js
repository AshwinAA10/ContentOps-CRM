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
exports.MetaGraphService = void 0;
const common_1 = require("@nestjs/common");
const token_encryption_service_1 = require("./token-encryption.service");
const prisma_service_1 = require("../prisma/prisma.service");
let MetaGraphService = class MetaGraphService {
    constructor(http, tokenEncryption, prisma) {
        this.http = http;
        this.tokenEncryption = tokenEncryption;
        this.prisma = prisma;
        this.AUTH_URL = 'https://www.facebook.com/v18.0/dialog/oauth';
        this.TOKEN_URL = 'https://graph.facebook.com/v18.0/oauth/access_token';
        this.DEBUG_TOKEN_URL = 'https://graph.facebook.com/v18.0/debug_token';
        this.SCOPES = [
            'pages_read_engagement',
            'pages_manage_posts',
            'pages_show_list',
            'instagram_basic',
            'instagram_content_publish',
        ];
    }
    getOAuthUrl(state, agencyId, userId) {
        const params = new URLSearchParams({
            client_id: process.env.META_CLIENT_ID || '',
            redirect_uri: `${process.env.BASE_URL}/integrations/meta/callback`,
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
        const tokenResponse = await this.http.axiosRef.get(this.TOKEN_URL, {
            params: {
                client_id: process.env.META_CLIENT_ID,
                client_secret: process.env.META_CLIENT_SECRET,
                code,
                redirect_uri: `${process.env.BASE_URL}/integrations/meta/callback`,
            },
        });
        const { access_token, token_type, expires_in } = tokenResponse.data;
        const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(access_token);
        let connectedAccount = await this.prisma.connectedAccount.findFirst({
            where: {
                userId,
                agencyId,
                provider: 'meta',
            },
        });
        if (connectedAccount) {
            connectedAccount = await this.prisma.connectedAccount.update({
                where: { id: connectedAccount.id },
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
        else {
            connectedAccount = await this.prisma.connectedAccount.create({
                data: {
                    userId,
                    agencyId,
                    provider: 'meta',
                    accessToken: accessEncrypted,
                    accessTokenIv: accessIv,
                    accessTokenTag: accessTag,
                    tokenType,
                    expiresAt: new Date(Date.now() + expires_in * 1000),
                },
            });
        }
    }
    async refreshToken(accountId) {
        const account = await this.prisma.connectedAccount.findUnique({
            where: { id: accountId },
        });
        if (!account || account.provider !== 'meta') {
            throw new common_1.HttpException('Invalid or non-Meta connected account', common_1.HttpStatus.BAD_REQUEST);
        }
        const accessToken = this.tokenEncryption.decrypt(account.accessTokenIv, account.accessToken, account.accessTokenTag);
        const tokenResponse = await this.http.axiosRef.get(this.TOKEN_URL, {
            params: {
                grant_type: 'fb_exchange_token',
                client_id: process.env.META_CLIENT_ID,
                client_secret: process.env.META_CLIENT_SECRET,
                fb_exchange_token: accessToken,
            },
        });
        const { access_token: newAccessToken, expires_in } = tokenResponse.data;
        const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(newAccessToken);
        await this.prisma.connectedAccount.update({
            where: { id: accountId },
            data: {
                accessToken: accessEncrypted,
                accessTokenIv: accessIv,
                accessTokenTag: accessTag,
                expiresAt: new Date(Date.now() + expires_in * 1000),
                updatedAt: new Date(),
            },
        });
    }
    async revokeToken(accountId) {
        const account = await this.prisma.connectedAccount.findUnique({
            where: { id: accountId },
        });
        if (!account || account.provider !== 'meta') {
            throw new common_1.HttpException('Invalid or non-Meta connected account', common_1.HttpStatus.BAD_REQUEST);
        }
        await this.prisma.connectedAccount.delete({
            where: { id: accountId },
        });
    }
    getAccessToken(accountId) {
        const account = this.prisma.connectedAccount.findUnique({
            where: { id: accountId },
        });
        if (!account || account.provider !== 'meta') {
            throw new Error('Invalid or non-Meta connected account');
        }
        return this.tokenEncryption.decrypt(account.accessTokenIv, account.accessToken, account.accessTokenTag);
    }
};
exports.MetaGraphService = MetaGraphService;
exports.MetaGraphService = MetaGraphService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof common_1.HttpService !== "undefined" && common_1.HttpService) === "function" ? _a : Object, token_encryption_service_1.TokenEncryptionService,
        prisma_service_1.PrismaService])
], MetaGraphService);
//# sourceMappingURL=meta-graph.service.js.map