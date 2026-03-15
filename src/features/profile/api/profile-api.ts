import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type { User } from '@/features/auth/types';

export const profileApi = {
  async getProfile(): Promise<User> {
    return apiClient.get<User>(ENDPOINTS.profile);
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    return apiClient.patch<User>(ENDPOINTS.profile, data);
  },
};
