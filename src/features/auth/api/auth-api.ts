import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';
import type { LoginResult, RegisterData, User } from '@/features/auth/types';

export const authApi = {
  async login(email: string, password: string): Promise<LoginResult> {
    return apiClient.post<LoginResult>(ENDPOINTS.login, { email, password });
  },

  async login2fa(tempToken: string, code: string): Promise<LoginResult> {
    return apiClient.post<LoginResult>(ENDPOINTS.login2fa, {
      temp_token: tempToken,
      code,
    });
  },

  async registerPatient(data: RegisterData): Promise<{ user: User }> {
    return apiClient.post<{ user: User }>(ENDPOINTS.registerPatient, data);
  },

  async verifyOtp(email: string, otp: string): Promise<LoginResult> {
    return apiClient.post<LoginResult>(ENDPOINTS.verifyOtp, { email, otp });
  },

  async requestOtp(email: string): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.requestOtp, { email });
  },

  async logout(refreshToken: string): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.logout, { refresh: refreshToken });
  },

  async getProfile(): Promise<User> {
    return apiClient.get<User>(ENDPOINTS.profile);
  },

  async googleLogin(idToken: string): Promise<LoginResult> {
    return apiClient.post<LoginResult>(ENDPOINTS.googleAuthPatient, {
      id_token: idToken,
    });
  },
};
