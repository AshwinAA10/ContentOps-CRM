import { AssetType } from '@prisma/client';
export declare class UpdateAssetDto {
    name?: string;
    type?: AssetType;
    url?: string;
    dimensions?: string;
    duration?: number;
    fileSize?: number;
}
