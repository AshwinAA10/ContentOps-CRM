import api from './api';

export interface AnalyticsSummary {
  totalAgencies: number;
  totalUsers: number;
  totalAssets: number;
  totalChannels: number;
  totalSchedules: number;
  totalAnalyticsSnapshots: number;
}

export interface KPIAggregationItem {
  scheduleId: string;
  metricName: string;
  totalValue: number;
}

export const analyticsService = {
  getSummary: async (): Promise<AnalyticsSummary> => {
    const { data } = await api.get<AnalyticsSummary>('/analytics/summary');
    return data;
  },
  getKPIAggregation: async (): Promise<KPIAggregationItem[]> => {
    const { data } = await api.get<KPIAggregationItem[]>('/analytics/kpi');
    return data;
  },
};