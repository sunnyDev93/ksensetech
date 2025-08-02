import { useState, useCallback } from 'react';
import { API_CONFIG } from '@/utils/constants';
import type { ApiError } from '@/types';

interface UseApiCallReturn {
  loading: boolean;
  error: string | null;
  apiCall: <T>(endpoint: string, options?: RequestInit, retryCount?: number) => Promise<T>;
  clearError: () => void;
}

export const useApiCall = (): UseApiCallReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const apiCall = useCallback(async <T>(
    endpoint: string,
    options: RequestInit = {},
    retryCount = 0
  ): Promise<T> => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'x-api-key': API_CONFIG.API_KEY,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      // Handle rate limiting
      if (response.status === 429 && retryCount < API_CONFIG.MAX_RETRIES) {
        await new Promise(resolve => 
          setTimeout(resolve, API_CONFIG.RETRY_DELAY * (retryCount + 1))
        );
        return apiCall(endpoint, options, retryCount + 1);
      }

      // Handle server errors
      if ((response.status === 500 || response.status === 503) && retryCount < API_CONFIG.MAX_RETRIES) {
        await new Promise(resolve => setTimeout(resolve, API_CONFIG.RETRY_DELAY));
        return apiCall(endpoint, options, retryCount + 1);
      }

      if (!response.ok) {
        const errorData: ApiError = {
          message: `API Error: ${response.status} ${response.statusText}`,
          status: response.status,
        };
        throw new Error(errorData.message);
      }

      const data = await response.json();
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { apiCall, loading, error, clearError };
};