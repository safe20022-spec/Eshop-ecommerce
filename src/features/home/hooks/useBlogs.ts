import { useQuery } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { apiClient } from '../../../api/axios';
import type { BlogPost } from '../data/blogsData';

const getBlogs = async (signal?: AbortSignal): Promise<BlogPost[]> => {
  const response = await apiClient.get<BlogPost[]>('/blogs', {
    signal,
    timeout: 10000,
  });
  return response.data;
};

export const useBlogs = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: ({ signal }) => getBlogs(signal),
    enabled,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    retry: (failureCount, error) => {
      if (isAxiosError(error)) {
        const status = error.response?.status;
        if (status && status >= 400 && status < 500 && status !== 408 && status !== 429) {
          return false;
        }
      }
      return failureCount < 2;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
  });
};