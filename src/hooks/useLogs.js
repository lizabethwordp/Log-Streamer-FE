import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState, useEffect, useCallback } from 'react';
import { fetchLogs } from '../services/logService';

export const useLogs = (filters = {}) => {
  const [isStreaming, setIsStreaming] = useState(false);
  const queryClient = useQueryClient();

  const {
    data: logs = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['logs', filters],
    queryFn: () => fetchLogs(filters),
    refetchInterval: isStreaming ? 2000 : false,
    staleTime: 1000,
  });

  const toggleStreaming = useCallback(() => {
    setIsStreaming(prev => !prev);
  }, []);

  const refreshLogs = useCallback(() => {
    queryClient.invalidateQueries(['logs']);
  }, [queryClient]);

  return {
    logs,
    isLoading,
    error,
    isStreaming,
    toggleStreaming,
    refreshLogs,
    refetch
  };
};