import { Injectable, HttpService, HttpException, HttpStatus } from '@nestjs/common';
import { TokenEncryptionService } from './token-encryption.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GoogleYouTubeService {
  constructor(
    private http: HttpService,
    private tokenEncryption: TokenEncryptionService,
    private prisma: PrismaService,
  ) {}

  // Google OAuth2 endpoint
  private readonly AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
  private readonly TOKEN_URL = 'https://oauth2.googleapis.com/token';
  private readonly REVOKE_URL = 'https://oauth2.googleapis.com/revoke';

  // Scopes for YouTube API
  private readonly SCOPES = [
    'https://www.googleapis.com/auth/youtube.upload',
    'https://www.googleapis.com/auth/youtube',
  ];

  /**
   * Generate the Google OAuth2 URL for user consent
   */
  getOAuthUrl(state: string, agencyId: string, userId: string): string {
    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID || '',
      redirect_uri: `${process.env.BASE_URL}/integrations/google/callback`,
      scope: this.SCOPES.join(' '),
      response_type: 'code',
      access_type: 'offline',
      prompt: 'consent',
      state: JSON.stringify({ agencyId, userId }), // Pass agency and user IDs in state
    });

    return `${this.AUTH_URL}?${params.toString()}`;
  }

  /**
   * Handle the OAuth callback from Google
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
    const tokenResponse = await this.http.axiosRef.post(this.TOKEN_URL, new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      code,
      grant_type: 'authorization_code',
      redirect_uri: `${process.env.BASE_URL}/integrations/google/callback`,
    }));

    const { access_token, refresh_token, expires_in, scope, token_type } = tokenResponse.data;

    // Encrypt tokens before storage
    const { iv: accessIv, encryptedData: accessEncrypted, tag: accessTag } = this.tokenEncryption.encrypt(access_token);
    const { iv: refreshIv, encryptedData: refreshEncrypted, tag: refreshTag } = this.tokenEncryption.encrypt(refresh_token);

    // Find or create the connected account for this user, agency, and provider
    // We need to find the channel first? Actually, the connected account is per user per provider per channel?
    // But we don't have the channel ID yet. We'll assume the user will select a channel after connecting.
    // For now, we'll create a connected account without a channel ID, and the user will later associate it with a channel.
    // Alternatively, we can create the connected account when the user selects a channel to publish to.
    // We'll leave the channelId as null for now and update it later.

    // Check if a connected account already exists for this user and provider
    let connectedAccount = await this.prisma.connectedAccount.findFirst({
      where: {
        userId,
        agencyId,
        provider: 'google',
      },
    });

    if (connectedAccount) {
      // Update existing account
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
      // Create new account
      connectedAccount = await this.prisma.connectedAccount.create({
        data: {
          userId,
          agencyId,
          provider: 'google',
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

    // Note: We are not setting channelId here. The user will need to go to the UI to select a channel
    // and then we will update the connectedAccount with the channelId.
  }

  /**
   * Refresh the access token for a given connected account
   */
  async refreshToken(accountId: string): Promise<void> {
    const account = await this.prisma.connectedAccount.findUnique({
      where: { id: accountId },
    });

    if (!account || account.provider !== 'google') {
      throw new HttpException('Invalid or non-Google connected account', HttpStatus.BAD_REQUEST);
    }

    // Decrypt the refresh token
    const refreshToken = this.tokenEncryption.decrypt(
      account.refreshTokenIv,
      account.refreshToken,
      account.refreshTokenTag,
    );

    // Request new access token
    const tokenResponse = await this.http.axiosRef.post(this.TOKEN_URL, new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }));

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
        scope,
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

    if (!account || account.provider !== 'google') {
      throw new HttpException('Invalid or non-Google connected account', HttpStatus.BAD_REQUEST);
    }

    // Decrypt the access token
    const accessToken = this.tokenEncryption.decrypt(
      account.accessTokenIv,
      account.accessToken,
      account.accessTokenTag,
    );

    // Revoke the token
    await this.http.axiosRef.post(this.REVOKE_URL, new URLSearchParams({
      token: accessToken,
    }));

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

    if (!account || account.provider !== 'google') {
      throw new Error('Invalid or non-Google connected account');
    }

    return this.tokenEncryption.decrypt(
      account.accessTokenIv,
      account.accessToken,
      account.accessTokenTag,
    );
  }
}