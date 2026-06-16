import { Controller, Get, Query, Redirect, HttpStatus } from '@nestjs/common';
import { GoogleYouTubeService } from './google-youtube.service';
import { MetaGraphService } from './meta-graph.service';
import { TikTokService } from './tiktok.service';

@Controller('integrations')
export class IntegrationsController {
  constructor(
    private googleYouTubeService: GoogleYouTubeService,
    private metaGraphService: MetaGraphService,
    private tiktokService: TikTokService,
  ) {}

  // Google OAuth callback
  @Get('google/callback')
  @Redirect()
  async googleCallback(
    @Query('code') code: string,
    @Query('state') state: string,
    @Query('error') error?: string,
  ) {
    if (error) {
      // Redirect to frontend with error
      return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=google&message=${encodeURIComponent(error)}`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    }

    try {
      await this.googleYouTubeService.handleCallback(code, state);
      // Redirect to frontend success page
      return { url: `${process.env.FRONTEND_URL}/integrations/success?provider=google`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    } catch (err) {
      // Redirect to frontend with error
      return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=google&message=${encodeURIComponent((err as Error).message)}`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    }
  }

  // Meta OAuth callback
  @Get('meta/callback')
  @Redirect()
  async metaCallback(
    @Query('code') code: string,
    @Query('state') state: string,
    @Query('error') error?: string,
    @Query('error_reason') errorReason?: string,
    @Query('error_description') errorDescription?: string,
  ) {
    if (error) {
      const message = errorDescription || errorReason || error;
      return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=meta&message=${encodeURIComponent(message)}`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    }

    try {
      await this.metaGraphService.handleCallback(code, state);
      return { url: `${process.env.FRONTEND_URL}/integrations/success?provider=meta`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    } catch (err) {
      return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=meta&message=${encodeURIComponent((err as Error).message)}`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    }
  }

  // TikTok OAuth callback
  @Get('tiktok/callback')
  @Redirect()
  async tiktokCallback(
    @Query('code') code: string,
    @Query('state') state: string,
    @Query('error') error?: string,
    @Query('error_description') errorDescription?: string,
  ) {
    if (error) {
      const message = errorDescription || error;
      return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=tiktok&message=${encodeURIComponent(message)}`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    }

    try {
      await this.tiktokService.handleCallback(code, state);
      return { url: `${process.env.FRONTEND_URL}/integrations/success?provider=tiktok`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    } catch (err) {
      return { url: `${process.env.FRONTEND_URL}/integrations/error?provider=tiktok&message=${encodeURIComponent((err as Error).message)}`, statusCode: HttpStatus.TEMPORARY_REDIRECT };
    }
  }
}