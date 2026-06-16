import type { Asset } from '@shared/types';
import { useDataStore } from '../store/dataStore';

export const assetService = {
  getAll: async (): Promise<Asset[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...useDataStore.getState().assets]);
      }, 600);
    });
  },
  create: async (assetData: FormData): Promise<Asset> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Extract basic info from FormData for the mock asset
        const name = (assetData.get('file') as File)?.name || 'New_Asset';
        const type = name.toLowerCase().endsWith('.mp4') ? 'VIDEO' : 'IMAGE';
        
        const newAsset: Asset = {
          id: `asset-${Date.now()}`,
          name,
          type: type as any,
          url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', // placeholder
          agencyId: '1',
          ownerId: 'user-1',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        useDataStore.getState().addAsset(newAsset);
        resolve(newAsset);
      }, 1000); // slightly longer for "upload"
    });
  },
  update: async (id: string, assetData: Partial<Asset>): Promise<Asset> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        useDataStore.getState().updateAsset(id, assetData);
        const updated = useDataStore.getState().assets.find(a => a.id === id);
        resolve(updated as Asset);
      }, 400);
    });
  },
  delete: async (id: string): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        useDataStore.getState().deleteAsset(id);
        resolve();
      }, 400);
    });
  },
};