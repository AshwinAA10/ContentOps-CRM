import { Injectable, HttpService, HttpException, HttpStatus } from '@nestjs/common';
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
  private readonly DEBUG_TOKEN_URL = 'https://graph.facebook.com/v18.0/debug_token';

  // Scopes for Meta Graph API (for Instagram and Facebook Pages)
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
   * Exchange authorization code for access token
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
    const tokenResponse = await this.http.axiosRef.get(this.TOKEN_URL, {
      params: {
        client_id: process.env.META_CLIENT_ID,
        client_secret: process.env.META_CLIENT_SECRET,
        code,
        redirect_uri: `${process.env.BASE_URL}/integrations/meta/callback`,
      },
    });

    const { access_token, token_type, expires_in } = tokenResponse.data;

    // For long-lived tokens, we need to exchange the short-lived token
    // But for simplicity, we assume we get a long-lived token or we handle it elsewhere.
    // In production, you would exchange for a long-lived token.

    // Encrypt the access token
    const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(access_token);

    // Find or create the connected account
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
    } else {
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

  /**
   * Refresh the access token for Meta (by exchanging for a new long-lived token)
   * Note: Meta does not have a traditional refresh token. We get a long-lived token (about 60 days)
   * and then we need to refresh it before it expires.
   */
  async refreshToken(accountId: string): Promise<void> {
    const account = await this.prisma.connectedAccount.findUnique({
      where: { id: accountId },
    });

    if (!account || account.provider !== 'meta') {
      throw new HttpException('Invalid or non-Meta connected account', HttpStatus.BAD_REQUEST);
    }

    // Decrypt the current access token
    const accessToken = this.tokenEncryption.decrypt(
      account.accessTokenIv,
      account.accessToken,
      account.accessTokenTag,
    );

    // Exchange for a new long-lived token
    const tokenResponse = await this.http.axiosRef.get(this.TOKEN_URL, {
      params: {
        grant_type: 'fb_exchange_token',
        client_id: process.env.META_CLIENT_ID,
        client_secret: process.env.META_CLIENT_SECRET,
        fb_exchange_token: accessToken,
      },
    });

    const { access_token: newAccessToken, expires_in } = tokenResponse.data;

    // Encrypt new access token
    const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(newAccessToken);

    // Update the account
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

  /**
   * Revoke the token and disconnect the account
   * Note: Meta does not have a standard revoke endpoint. We can delete the token by setting it to null or removing the permission.
   * For simplicity, we just remove the connected account.
   */
  async revokeToken(accountId: string): Promise<void> {
    const account = await this.prisma.connectedAccount.findUnique({
      where: { id: accountId },
    });

    if (!account || account.provider !== 'meta') {
      throw new HttpException('Invalid or non-Meta connected account', HttpStatus.BAD_REQUEST);
    }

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

    if (!account || account.provider !== 'meta') {
      throw new Error('Invalid or non-Meta connected account');
    }

    return this.tokenEncryption.decrypt(
      account.accessTokenIv,
      account.accessToken,
      account.accessTokenTag,
    );
  }
}