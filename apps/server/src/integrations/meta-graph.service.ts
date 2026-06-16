import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { TokenEncryptionService } from './token-encryption.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MetaGraphService {
  constructor(
    private http: HttpService,
    private tokenEncryption: TokenEncryptionService,
    private prisma: PrismaService,
  ) {}

  // Meta (Facebook) OAuth endpoint
  private readonly AUTH_URL = 'https://www.facebook.com/v18.0/dialog/oauth';
  private readonly TOKEN_URL = 'https://graph.facebook.com/v18.0/oauth/access_token';

  // Scopes for Meta Graph API
  private readonly SCOPES = [
    'pages_read_engagement',
    'pages_manage_posts',
    'pages_show_list',
    'instagram_basic',
    'instagram_content_publish',
  ];

  /**
   * Generate the Meta OAuth URL for user consent
   */
  getOAuthUrl(state: string, agencyId: string, userId: string): string {
    const params = new URLSearchParams({
      client_id: process.env.META_CLIENT_ID || '',
      redirect_uri: `${process.env.BASE_URL}/integrations/meta/callback`,
      scope: this.SCOPES.join(','),
      response_type: 'code',
      state: JSON.stringify({ agencyId, userId }),
    });

    return `${this.AUTH_URL}?${params.toString()}`;
  }

  /**
   * Handle the OAuth callback from Meta
   */
  async handleCallback(code: string, state: string): Promise<void> {
    let parsedState: { agencyId: string; userId: string };
    try {
      parsedState = JSON.parse(state);
    } catch (_e) {
      throw new HttpException('Invalid state parameter', HttpStatus.BAD_REQUEST);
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

    const { access_token, token_type, expires_in } = tokenResponse.data as {
      access_token: string;
      token_type: string;
      expires_in: number;
    };

    const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(access_token);

    const existingAccount = await this.prisma.connectedAccount.findFirst({
      where: { userId, agencyId, provider: 'meta' },
    });

    if (existingAccount) {
      await this.prisma.connectedAccount.update({
        where: { id: existingAccount.id },
        data: {
          accessToken: accessEncrypted,
          accessTokenIv: accessIv,
          accessTokenTag: accessTag,
          tokenType: token_type,
          expiresAt: new Date(Date.now() + expires_in * 1000),
        },
      });
    } else {
      await this.prisma.connectedAccount.create({
        data: {
          userId,
          agencyId,
          provider: 'meta',
          accessToken: accessEncrypted,
          accessTokenIv: accessIv,
          accessTokenTag: accessTag,
          refreshToken: '',
          tokenType: token_type,
          expiresAt: new Date(Date.now() + expires_in * 1000),
        },
      });
    }
  }

  /**
   * Refresh the access token for Meta
   */
  async refreshToken(accountId: string): Promise<void> {
    const account = await this.prisma.connectedAccount.findUnique({
      where: { id: accountId },
    });

    if (!account || account.provider !== 'meta') {
      throw new HttpException('Invalid or non-Meta connected account', HttpStatus.BAD_REQUEST);
    }

    const accessToken = this.tokenEncryption.decrypt(
      account.accessTokenIv ?? '',
      account.accessToken,
      account.accessTokenTag ?? '',
    );

    const tokenResponse = await this.http.axiosRef.get(this.TOKEN_URL, {
      params: {
        grant_type: 'fb_exchange_token',
        client_id: process.env.META_CLIENT_ID,
        client_secret: process.env.META_CLIENT_SECRET,
        fb_exchange_token: accessToken,
      },
    });

    const { access_token: newAccessToken, expires_in } = tokenResponse.data as {
      access_token: string;
      expires_in: number;
    };

    const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(newAccessToken);

    await this.prisma.connectedAccount.update({
      where: { id: accountId },
      data: {
        accessToken: accessEncrypted,
        accessTokenIv: accessIv,
        accessTokenTag: accessTag,
        expiresAt: new Date(Date.now() + expires_in * 1000),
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

    if (!account || account.provider !== 'meta') {
      throw new HttpException('Invalid or non-Meta connected account', HttpStatus.BAD_REQUEST);
    }

    await this.prisma.connectedAccount.delete({
      where: { id: accountId },
    });
  }

  /**
   * Get the decrypted access token for API calls
   */
  async getAccessToken(accountId: string): Promise<string> {
    const account = await this.prisma.connectedAccount.findUnique({
      where: { id: accountId },
    });

    if (!account || account.provider !== 'meta') {
      throw new Error('Invalid or non-Meta connected account');
    }

    return this.tokenEncryption.decrypt(
      account.accessTokenIv ?? '',
      account.accessToken,
      account.accessTokenTag ?? '',
    );
  }
}