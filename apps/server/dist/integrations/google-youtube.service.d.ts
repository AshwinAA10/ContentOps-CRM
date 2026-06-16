import { HttpService } from '@nestjs/axios';
import { TokenEncryptionService } from './token-encryption.service';
import { PrismaService } from '../prisma/prisma.service';
export declare class GoogleYouTubeService {
    private http;
    private tokenEncryption;
    private prisma;
    constructor(http: HttpService, tokenEncryption: TokenEncryptionService, prisma: PrismaService);
    private readonly AUTH_URL;
    private readonly TOKEN_URL;
    private readonly REVOKE_URL;
    private readonly SCOPES;
    getOAuthUrl(state: string, agencyId: string, userId: string): string;
    handleCallback(code: string, state: string): Promise<void>;
    refreshToken(accountId: string): Promise<void>;
    revokeToken(accountId: string): Promise<void>;
    getAccessToken(accountId: string): Promise<string>;
}
