/**
 * API response types and error handling
 */

export interface HealthCheckResponse {
  status: string;
  timestamp?: string;
  backend?: string;
  [key: string]: unknown;
}

export interface ContactResponse {
  success: boolean;
  message?: string;
  data?: {
    id?: string;
    name?: string;
    email?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export type ApiResponse<T = unknown> = T;

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}
