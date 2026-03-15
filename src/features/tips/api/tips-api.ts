import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type { HealthTip } from '@/features/tips/types';

export const tipsApi = {
  async getDailyTip(): Promise<HealthTip> {
    return apiClient.get<HealthTip>(ENDPOINTS.dailyTip);
  },
};
