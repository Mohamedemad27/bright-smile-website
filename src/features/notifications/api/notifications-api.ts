import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type { Notification } from '@/features/notifications/types';

export const notificationsApi = {
  async getAll(): Promise<Notification[]> {
    return apiClient.get<Notification[]>(ENDPOINTS.notifications);
  },

  async markRead(id: string): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.notificationRead(id));
  },

  async markAllRead(): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.notificationsReadAll);
  },
};
