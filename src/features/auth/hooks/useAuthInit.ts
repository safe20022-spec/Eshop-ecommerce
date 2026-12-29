import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../../api/axios';
import { useAuthStore } from '../store/useAuthStore';
import { mockReady } from '../../../main';
import type { User } from '../../../types/auth';

export const useAuthInit = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const [isMockReady, setIsMockReady] = useState(false);

  useEffect(() => {
    let active = true;
    mockReady.finally(() => {
      if (active) setIsMockReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const { data, error, isLoading } = useQuery({
    queryKey: ['auth-me'],
    enabled: isMockReady,
    queryFn: async () => {
      const response = await apiClient.get<{ user: User }>('/auth/me');
      return response.data;
    },
    retry: false,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (data?.user) {
      setAuth(data.user);
    } else if (error) {
      useAuthStore.getState().setLoading(false);
      clearAuth();
    }
  }, [data, error, setAuth, clearAuth]);

  return { isInitializing: !isMockReady || isLoading };
};