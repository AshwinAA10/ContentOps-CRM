import api from './api';
import type { Schedule } from '@shared/types';


export const schedulerService = {
  getAll: async (): Promise<Schedule[]> => {
    const { data } = await api.get<Schedule[]>('/schedules');
    return data;
  },
  create: async (scheduleData: Partial<Schedule>): Promise<Schedule> => {
    const { data } = await api.post<Schedule>('/schedules', scheduleData);
    return data;
  },
  updateStatus: async (id: string, status: Schedule['status']): Promise<Schedule> => {
    const { data } = await api.patch<Schedule>(`/schedules/${id}/status`, { status });
    return data;
  },
  // We might also have a delete or update, but not required per task
};