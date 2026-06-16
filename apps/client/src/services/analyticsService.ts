import { useDataStore } from '../store/dataStore';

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
    return new Promise((resolve) => {
      setTimeout(() => {
        const state = useDataStore.getState();
        resolve({
          totalAgencies: 1,
          totalUsers: state.teamMembers.length,
          totalAssets: state.assets.length,
          totalChannels: 4,
          totalSchedules: state.campaigns.length,
          totalAnalyticsSnapshots: 124,
        });
      }, 300);
    });
  },
  getKPIAggregation: async (): Promise<KPIAggregationItem[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { scheduleId: '1', metricName: 'Views', totalValue: 45000 },
          { scheduleId: '2', metricName: 'Clicks', totalValue: 3200 },
        ]);
      }, 300);
    });
  },
};