import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  securityApi,
  type ChangePasswordData,
  type ConfirmPasswordResetData,
} from '@/features/security/api/security-api';

export function useChangePassword() {
  return useMutation({
    mutationFn: (data: ChangePasswordData) => securityApi.changePassword(data),
  });
}

export function useRequestPasswordReset() {
  return useMutation({
    mutationFn: (email: string) => securityApi.requestPasswordReset(email),
  });
}

export function useVerifyPasswordResetOtp() {
  return useMutation({
    mutationFn: ({ email, otp }: { email: string; otp: string }) =>
      securityApi.verifyPasswordResetOtp(email, otp),
  });
}

export function useConfirmPasswordReset() {
  return useMutation({
    mutationFn: (data: ConfirmPasswordResetData) =>
      securityApi.confirmPasswordReset(data),
  });
}

export function use2faStatus() {
  return useQuery({
    queryKey: ['2fa', 'status'],
    queryFn: () => securityApi.get2faStatus(),
  });
}

export function useSetup2fa() {
  return useMutation({
    mutationFn: () => securityApi.setup2fa(),
  });
}

export function useVerifySetup2fa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code: string) => securityApi.verifySetup2fa(code),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['2fa'] });
    },
  });
}

export function useDisable2fa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ password, code }: { password: string; code: string }) =>
      securityApi.disable2fa(password, code),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['2fa'] });
    },
  });
}

export function useBackupCodesCount() {
  return useQuery({
    queryKey: ['2fa', 'backup-codes-count'],
    queryFn: () => securityApi.getBackupCodesCount(),
  });
}

export function useRegenerateBackupCodes() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (password: string) =>
      securityApi.regenerateBackupCodes(password),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['2fa', 'backup-codes-count'],
      });
    },
  });
}
