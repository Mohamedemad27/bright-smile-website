import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type { Doctor, DoctorDetail } from '@/features/doctors/types';

export interface GetDoctorsParams {
  category?: string;
  search?: string;
  page?: number;
}

export const doctorsApi = {
  async getTopDoctors(): Promise<Doctor[]> {
    return apiClient.get<Doctor[]>(ENDPOINTS.topDoctors);
  },

  async getDoctorDetail(id: string): Promise<DoctorDetail> {
    return apiClient.get<DoctorDetail>(ENDPOINTS.doctorDetail(id));
  },

  async getDoctors(params?: GetDoctorsParams): Promise<Doctor[]> {
    return apiClient.get<Doctor[]>(ENDPOINTS.doctors, { params });
  },
};
