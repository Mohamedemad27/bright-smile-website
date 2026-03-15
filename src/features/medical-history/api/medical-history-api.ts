import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type { MedicalHistory, MedicalHistoryData } from '@/features/medical-history/types';

export const medicalHistoryApi = {
  async get(): Promise<MedicalHistory> {
    return apiClient.get<MedicalHistory>(ENDPOINTS.medicalHistory);
  },

  async create(data: MedicalHistoryData): Promise<MedicalHistory> {
    return apiClient.post<MedicalHistory>(ENDPOINTS.medicalHistory, data);
  },

  async update(data: Partial<MedicalHistoryData>): Promise<MedicalHistory> {
    return apiClient.patch<MedicalHistory>(ENDPOINTS.medicalHistory, data);
  },
};
