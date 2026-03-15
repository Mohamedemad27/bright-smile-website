import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type { ServiceCategory } from '@/features/services/types';
import type { Doctor } from '@/features/doctors/types';

export interface GetServiceDoctorsParams {
  category?: string;
  search?: string;
}

export const servicesApi = {
  async getCategories(): Promise<ServiceCategory[]> {
    return apiClient.get<ServiceCategory[]>(ENDPOINTS.categories);
  },

  async getDoctors(params?: GetServiceDoctorsParams): Promise<Doctor[]> {
    return apiClient.get<Doctor[]>(ENDPOINTS.doctors, { params });
  },
};
