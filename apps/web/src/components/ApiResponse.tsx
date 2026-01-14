/**
 * Component for displaying API responses with proper typing and accessibility
 */

import type { HealthCheckResponse, ContactResponse } from "@/types/api";

interface ApiResponseProps {
  data: HealthCheckResponse | ContactResponse | null;
  error?: string | null;
  loading?: boolean;
}

/**
 * Displays API response data, loading state, or error message
 */
export default function ApiResponse({ data, error, loading }: ApiResponseProps) {
  if (loading) {
    return (
      <div
        className="p-4 border rounded bg-gray-50"
        role="status"
        aria-live="polite"
        aria-label="Loading API response"
      >
        <span className="sr-only">Loading</span>
        Loading…
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 border rounded bg-red-50 text-red-700" role="alert" aria-live="assertive">
        <strong className="font-semibold">Error:</strong> {error}
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-2">
      <pre
        className="p-4 border rounded bg-black text-green-400 text-sm overflow-auto"
        role="region"
        aria-label="API response data"
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
