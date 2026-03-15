import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';

export interface TwoFactorStatus {
  is_enabled: boolean;
}

export interface Setup2faResult {
  qr_code: string;
  secret: string;
}

export interface ChangePasswordData {
  old_password: string;
  new_password: string;
  new_password_confirm: string;
}

export interface ConfirmPasswordResetData {
  reset_token: string;
  new_password: string;
  new_password_confirm: string;
}

export const securityApi = {
  async changePassword(data: ChangePasswordData): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.changePassword, data);
  },

  async requestPasswordReset(email: string): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.requestPasswordReset, { email });
  },

  async verifyPasswordResetOtp(
    email: string,
    otp: string,
  ): Promise<{ reset_token: string }> {
    return apiClient.post<{ reset_token: string }>(ENDPOINTS.verifyPasswordReset, {
      email,
      otp,
    });
  },

  async confirmPasswordReset(data: ConfirmPasswordResetData): Promise<void> {
    const { reset_token, ...body } = data;
    await apiClient.post<void>(ENDPOINTS.confirmPasswordReset, body, {
      headers: { Authorization: `Bearer ${reset_token}` },
    });
  },

  async get2faStatus(): Promise<TwoFactorStatus> {
    return apiClient.get<TwoFactorStatus>(ENDPOINTS.status2fa);
  },

  async setup2fa(): Promise<Setup2faResult> {
    return apiClient.post<Setup2faResult>(ENDPOINTS.setup2fa);
  },

  async verifySetup2fa(code: string): Promise<{ backup_codes: string[] }> {
    return apiClient.post<{ backup_codes: string[] }>(ENDPOINTS.verifySetup2fa, {
      code,
    });
  },

  async disable2fa(password: string, code: string): Promise<void> {
    await apiClient.post<void>(ENDPOINTS.disable2fa, { password, code });
  },

  async getBackupCodesCount(): Promise<{ unused_count: number }> {
    return apiClient.get<{ unused_count: number }>(ENDPOINTS.backupCodes2fa);
  },

  async regenerateBackupCodes(
    password: string,
  ): Promise<{ backup_codes: string[] }> {
    return apiClient.post<{ backup_codes: string[] }>(ENDPOINTS.backupCodes2fa, {
      password,
    });
  },
};
