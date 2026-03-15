import { useQuery } from '@tanstack/react-query';

import { tipsApi } from '@/features/tips/api/tips-api';

export function useDailyTip() {
  return useQuery({
    queryKey: ['tips', 'daily'],
    queryFn: () => tipsApi.getDailyTip(),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
