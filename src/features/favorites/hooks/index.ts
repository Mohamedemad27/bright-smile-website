import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { favoritesApi } from '@/features/favorites/api/favorites-api';

export function useFavoriteIds() {
  return useQuery({
    queryKey: ['favorites', 'ids'],
    queryFn: () => favoritesApi.getIds(),
  });
}

export function useFavorites() {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: () => favoritesApi.getAll(),
  });
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (doctorId: string) => favoritesApi.toggle(doctorId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
}
