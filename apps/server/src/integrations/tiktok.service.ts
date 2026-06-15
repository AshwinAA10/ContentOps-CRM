import { Injectable, HttpService, HttpException, HttpStatus } from '@nestjs/common';
import { TokenEncryptionService } from './token-encryption.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TikTokService {
  constructor(
    private http: HttpService,
    private tokenEncryption: TokenEncryptionService,
    private prisma: PrismaService,
  ) {}

  // TikTok OAuth endpoint (placeholder, adjust to actual TikTok API)
  private readonly AUTH_URL = 'https://www.tiktok.com/v2/auth/authorize/';
  private readonly TOKEN_URL = 'https://open.tiktokapis.com/v2/oauth/token/';
  private readonly REVOKE_URL = 'https://open.tiktokapis.com/v2/oauth/revoke/';

  // Scopes for TikTok API (adjust as per actual requirements)
  private readonly SCOPES = [
    'user.info.basic',
    'video.upload',
    'video.publish',
  ];

  /**
   * Generate the TikTok OAuth URL for user consent
   */
  getOAuthUrl(state: string, agencyId: string, userId: string): string {
    const params = new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY || '',
      redirect_uri: `${process.env.BASE_URL}/integrations/tiktok/callback`,
      scope: this.SCOPES.join(','),
      response_type: 'code',
      state: JSON.stringify({ agencyId, userId }),
    });

    return `${this.AUTH_URL}?${params.toString()}`;
  }

  /**
   * Handle the OAuth callback from TikTok
   * Exchange authorization code for access and refresh tokens
   */
  async handleCallback(code: string, state: string): Promise<void> {
    let parsedState: { agencyId: string; userId: string };
    try {
      parsedState = JSON.parse(state);
    } catch (e) {
      throw new HttpException('Invalid state parameter', HttpStatus.BAD_REQUEST);
    }

    const { agencyId, userId } = parsedState;

    // Exchange code for tokens
    const tokenResponse = await this.http.axiosRef.post(this.TOKEN_URL, {
      client_key: process.env.TIKTOK_CLIENT_KEY,
      client_secret: process.env.TIKTOK_CLIENT_SECRET,
      code,
      grant_type: 'authorization_code',
      redirect_uri: `${process.env.BASE_URL}/integrations/tiktok/callback`,
    });

    const { access_token, refresh_token, expires_in, scope, token_type } = tokenResponse.data;

    // Encrypt tokens before storage
    const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(access_token);
    const { iv: refreshIv, encryptedData: refreshEncrypted, tag: refreshTag } = this.tokenEncryption.encrypt(refresh_token);

    // Find or create the connected account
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
    } else {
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

  /**
   * Refresh the access token for TikTok
   */
  async refreshToken(accountId: string): Promise<void> {
    const account = await this.prisma.connectedAccount.findUnique({
      where: { id: accountId },
    });

    if (!account || account.provider !== 'tiktok') {
      throw new HttpException('Invalid or non-TikTok connected account', HttpStatus.BAD_REQUEST);
    }

    // Decrypt the refresh token
    const refreshToken = this.tokenEncryption.decrypt(
      account.refreshTokenIv,
      account.refreshToken,
      account.refreshTokenTag,
    );

    // Request new access token
    const tokenResponse = await this.http.axiosRef.post(this.TOKEN_URL, {
      client_key: process.env.TIKTOK_CLIENT_KEY,
      client_secret: process.env.TIKTOK_CLIENT_SECRET,
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    });

    const { access_token, expires_in, scope, token_type } = tokenResponse.data;

    // Encrypt new access token
    const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(access_token);

    // Update the account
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

  /**
   * Revoke the token and disconnect the account
   */
  async revokeToken(accountId: string): Promise<void> {
    const account = await this.prisma.connectedAccount.findUnique({
      where: { id: accountId },
    });

    if (!account || account.provider !== 'tiktok') {
      throw new HttpException('Invalid or non-TikTok connected account', HttpStatus.BAD_REQUEST);
    }

    // Decrypt the access token
    const accessToken = this.tokenEncryption.decrypt(
      account.accessTokenIv,
      account.accessToken,
      account.accessTokenTag,
    );

    // Revoke the token
    await this.http.axiosRef.post(this.REVOKE_URL, {
      client_key: process.env.TIKTOK_CLIENT_KEY,
      client_secret: process.env.TIKTOK_CLIENT_SECRET,
      token: accessToken,
    });

    // Remove the connected account
    await this.prisma.connectedAccount.delete({
      where: { id: accountId },
    });
  }

  /**
   * Get the decrypted access token for API calls
   */
  getAccessToken(accountId: string): string {
    const account = this.prisma.connectedAccount.findUnique({
      where: { id: accountId },
    });

    if (!account || account.provider !== 'tiktok') {
      throw new Error('Invalid or non-TikTok connected account');
    }

    return this.tokenEncryption.decrypt(
      account.accessTokenIv,
      account.accessToken,
      account.accessTokenTag,
    );
  }
}