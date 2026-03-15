import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type { Doctor } from '@/features/doctors/types';

export interface ToggleFavoriteResult {
  is_favorited: boolean;
}

export const favoritesApi = {
  async getIds(): Promise<string[]> {
    return apiClient.get<string[]>(ENDPOINTS.favoriteIds);
  },

  async getAll(): Promise<Doctor[]> {
    return apiClient.get<Doctor[]>(ENDPOINTS.favorites);
  },

  async toggle(doctorId: string): Promise<ToggleFavoriteResult> {
    return apiClient.post<ToggleFavoriteResult>(
      ENDPOINTS.favoriteToggle(doctorId),
    );
  },
};
