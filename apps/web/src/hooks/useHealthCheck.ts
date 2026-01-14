/**
 * Custom hook for health check operations
 */

import { useState, useCallback } from "react";
import { BackendKey } from "@/lib/backends";
import { checkHealth } from "@/lib/api";
import type { HealthCheckResponse } from "@/types/api";
import { formatError } from "@/lib/utils";

interface UseHealthCheckReturn {
  data: HealthCheckResponse | null;
  error: string | null;
  loading: boolean;
  execute: (backend: BackendKey) => Promise<void>;
  reset: () => void;
}

/**
 * Hook for managing health check state and execution
 */
export function useHealthCheck(): UseHealthCheckReturn {
  const [data, setData] = useState<HealthCheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const execute = useCallback(async (backend: BackendKey) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await checkHealth(backend);
      setData(result);
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { data, error, loading, execute, reset };
}
