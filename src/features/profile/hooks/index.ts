import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { profileApi } from '@/features/profile/api/profile-api';
import type { User } from '@/features/auth/types';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => profileApi.getProfile(),
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<User>) => profileApi.updateProfile(data),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['profile'], updatedUser);
    },
  });
}
