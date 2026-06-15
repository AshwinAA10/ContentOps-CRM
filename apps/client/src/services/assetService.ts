import api from './api';
import { Asset } from '../shared/types';

export const assetService = {
  getAll: async (): Promise<Asset[]> => {
    const { data } = await api.get<Asset[]>('/assets');
    return data;
  },
  create: async (assetData: FormData): Promise<Asset> => {
    const { data } = await api.post<Asset>('/assets', assetData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },
  update: async (id: string, assetData: Partial<Asset>): Promise<Asset> => {
    const { data } = await api.patch<Asset>(`/assets/${id}`, assetData);
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await api.delete(`/assets/${id}`);
  },
};