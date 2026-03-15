import { useQuery } from '@tanstack/react-query';

import { doctorsApi } from '@/features/doctors/api/doctors-api';

export function useTopDoctors() {
  return useQuery({
    queryKey: ['doctors', 'top'],
    queryFn: () => doctorsApi.getTopDoctors(),
  });
}

export function useDoctorDetail(id: string) {
  return useQuery({
    queryKey: ['doctors', id],
    queryFn: () => doctorsApi.getDoctorDetail(id),
    enabled: !!id,
  });
}
