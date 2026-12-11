import { QueryClient } from "@tanstack/react-query";
import { ApiError, isRetryableError } from "../api/errors";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,

      retry: (failureCount, error) => {
        if (error instanceof ApiError) {
          return failureCount < 2 && isRetryableError(error);
        }

        return failureCount < 2;
      },

      retryDelay: (attemptIndex) => {
        const exponentialDelay = Math.min(1000 * 2 ** attemptIndex, 10000);

        const jitter = Math.random() * 250;

        return exponentialDelay + jitter;
      },

      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },

    mutations: {
      retry: false,
    },
  },
});
