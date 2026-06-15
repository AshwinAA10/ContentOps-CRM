export interface Agency {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'CREATOR' | 'EDITOR';
  agencyId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Asset {
  id: string;
  name: string;
  type: 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'AUDIO' | 'HTML' | 'JSON';
  url: string;
  fileSize?: number;
  dimensions?: string;
  duration?: number;
  agencyId: string;
  ownerId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Channel {
  id: string;
  name: string;
  type: 'EMAIL' | 'SOCIAL_MEDIA' | 'SEARCH_ENGINE' | 'DISPLAY_AD' | 'SMS' | 'PUSH_NOTIFICATION';
  agencyId: string;
  config?: Record<string, any>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Schedule {
  id: string;
  name: string;
  assetId: string;
  channelId: string;
  startTime: string;
  endTime?: string;
  timezone: string;
  recurrence?: string;
  status: 'PENDING' | 'PROCESSING' | 'PUBLISHED' | 'FAILED';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsSnapshot {
  id: string;
  metricName: string;
  metricValue: number;
  scheduleId: string;
  recordedAt: string;
}

export interface ConnectedAccount {
  id: string;
  userId: string;
  agencyId: string;
  channelId?: string;
  provider: 'google' | 'meta' | 'tiktok';
  accessToken: string; // In practice, this would be encrypted, but we handle decryption in the service
  refreshToken?: string;
  tokenType?: string;
  expiresAt?: string;
  scope?: string;
  createdAt: string;
  updatedAt: string;
}