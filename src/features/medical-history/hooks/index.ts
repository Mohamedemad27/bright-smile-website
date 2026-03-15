import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { medicalHistoryApi } from '@/features/medical-history/api/medical-history-api';
import type { MedicalHistoryData } from '@/features/medical-history/types';

export function useMedicalHistory() {
  return useQuery({
    queryKey: ['medical-history'],
    queryFn: () => medicalHistoryApi.get(),
  });
}

export function useCreateMedicalHistory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MedicalHistoryData) => medicalHistoryApi.create(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['medical-history'] });
    },
  });
}

export function useUpdateMedicalHistory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<MedicalHistoryData>) =>
      medicalHistoryApi.update(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['medical-history'] });
    },
  });
}
