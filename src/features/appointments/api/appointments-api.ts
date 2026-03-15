import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type {
  Appointment,
  CreateAppointmentData,
  SubmitReviewData,
} from '@/features/appointments/types';

export const appointmentsApi = {
  async getAll(): Promise<Appointment[]> {
    return apiClient.get<Appointment[]>(ENDPOINTS.appointments);
  },

  async getUpcoming(): Promise<Appointment | null> {
    try {
      return await apiClient.get<Appointment>(ENDPOINTS.upcomingAppointment);
    } catch {
      return null;
    }
  },

  async create(data: CreateAppointmentData): Promise<Appointment> {
    return apiClient.post<Appointment>(ENDPOINTS.appointments, data);
  },

  async updateStatus(
    appointmentId: string,
    status: string,
  ): Promise<Appointment> {
    return apiClient.patch<Appointment>(
      ENDPOINTS.appointmentStatus(appointmentId),
      { status },
    );
  },

  async submitReview(
    appointmentId: string,
    data: SubmitReviewData,
  ): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.appointmentReview(appointmentId), data);
  },
};
