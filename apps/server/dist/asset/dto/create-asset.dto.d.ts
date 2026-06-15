import { AssetType } from '../prisma/client';
export declare class CreateAssetDto {
    name: string;
    type: AssetType;
    url: string;
    dimensions?: string;
    duration?: string;
    fileSize?: string;
}
