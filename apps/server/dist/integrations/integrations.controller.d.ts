import { HttpStatus } from '@nestjs/common';
import { GoogleYouTubeService } from './google-youtube.service';
import { MetaGraphService } from './meta-graph.service';
import { TikTokService } from './tiktok.service';
export declare class IntegrationsController {
    private googleYouTubeService;
    private metaGraphService;
    private tiktokService;
    constructor(googleYouTubeService: GoogleYouTubeService, metaGraphService: MetaGraphService, tiktokService: TikTokService);
    googleCallback(code: string, state: string, error?: string): Promise<{
        url: string;
        statusCode: HttpStatus;
    }>;
    metaCallback(code: string, state: string, error?: string, errorReason?: string, errorDescription?: string): Promise<{
        url: string;
        statusCode: HttpStatus;
    }>;
    tiktokCallback(code: string, state: string, error?: string, errorDescription?: string): Promise<{
        url: string;
        statusCode: HttpStatus;
    }>;
}
