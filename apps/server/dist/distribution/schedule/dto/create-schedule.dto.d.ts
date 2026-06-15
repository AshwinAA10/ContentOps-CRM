export declare class CreateScheduleDto {
    name: string;
    assetId: string;
    channelId: string;
    startTime: Date;
    endTime?: Date;
    timezone?: string;
    recurrence?: string;
}
