import { useQuery } from '@tanstack/react-query';

import { servicesApi, type GetServiceDoctorsParams } from '@/features/services/api/services-api';

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => servicesApi.getCategories(),
  });
}

export function useServiceDoctors(params?: GetServiceDoctorsParams) {
  return useQuery({
    queryKey: ['services', 'doctors', params],
    queryFn: () => servicesApi.getDoctors(params),
  });
}
