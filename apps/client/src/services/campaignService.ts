export interface Campaign {
  id: string;
  name: string;
  status: 'Planning' | 'In Production' | 'Review' | 'Active' | 'Completed';
  startDate: string;
  endDate: string;
  budget: number;
  spend: number;
  platform: 'Cross-platform' | 'LinkedIn' | 'Twitter' | 'Instagram';
  assetsCount: number;
  team: string[];
}

import { useDataStore } from '../store/dataStore';

export const campaignService = {
  getAll: async (): Promise<Campaign[]> => {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...useDataStore.getState().campaigns]);
      }, 600);
    });
  },
  create: async (campaignData: Omit<Campaign, 'id'>): Promise<Campaign> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newCampaign: Campaign = {
          ...campaignData,
          id: `camp-${Date.now()}`
        };
        useDataStore.getState().addCampaign(newCampaign);
        resolve(newCampaign);
      }, 600);
    });
  },
  update: async (id: string, updates: Partial<Campaign>): Promise<Campaign> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        useDataStore.getState().updateCampaign(id, updates);
        const updated = useDataStore.getState().campaigns.find(c => c.id === id);
        resolve(updated as Campaign);
      }, 400);
    });
  },
  delete: async (id: string): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        useDataStore.getState().deleteCampaign(id);
        resolve();
      }, 400);
    });
  }
};
