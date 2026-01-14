/**
 * API client functions with proper error handling and typing
 */

import { BackendKey } from "./backends";
import { getApiBaseUrl } from "./config";
import { API_ENDPOINTS, REQUEST_TIMEOUT } from "@/constants";
import { createTimeoutPromise, formatError } from "./utils";
import type { HealthCheckResponse, ContactResponse, ApiError } from "@/types/api";

/**
 * Custom error class for API errors
 */
export class ApiClientError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string
  ) {
    super(message);
    this.name = "ApiClientError";
    Object.setPrototypeOf(this, ApiClientError.prototype);
  }
}

/**
 * Creates a fetch request with timeout and error handling
 */
async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs: number = REQUEST_TIMEOUT
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await Promise.race([
      fetch(url, {
        ...options,
        signal: controller.signal,
      }),
      createTimeoutPromise(timeoutMs),
    ]);

    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new ApiClientError(`Request timeout after ${timeoutMs}ms`, 408, "TIMEOUT");
    }
    throw error;
  }
}

/**
 * Builds API URL for a given backend and endpoint
 */
function buildApiUrl(backend: BackendKey, endpoint: string): string {
  return `${getApiBaseUrl()}/api/${backend}${endpoint}`;
}

/**
 * Parses error response from API
 */
async function parseErrorResponse(response: Response): Promise<ApiError> {
  let message = `Request failed with status ${response.status}`;
  let code: string | undefined;

  try {
    const data = await response.json();
    message = data.message || data.error || message;
    code = data.code;
  } catch {
    // If response is not JSON, use status text
    message = response.statusText || message;
  }

  return {
    message,
    status: response.status,
    code,
  };
}

/**
 * Checks health status of a backend service
 */
export async function checkHealth(backend: BackendKey): Promise<HealthCheckResponse> {
  const url = buildApiUrl(backend, API_ENDPOINTS.HEALTH);

  try {
    const response = await fetchWithTimeout(url, {
      method: "GET",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const error = await parseErrorResponse(response);
      throw new ApiClientError(error.message, error.status, error.code);
    }

    return response.json() as Promise<HealthCheckResponse>;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }
    throw new ApiClientError(formatError(error), undefined, "NETWORK_ERROR");
  }
}

/**
 * Contact form payload type
 */
export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

/**
 * Sends a contact form submission to the backend
 */
export async function sendContact(
  backend: BackendKey,
  payload: ContactPayload
): Promise<ContactResponse> {
  const url = buildApiUrl(backend, API_ENDPOINTS.CONTACT);

  try {
    const response = await fetchWithTimeout(
      url,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
      REQUEST_TIMEOUT
    );

    if (!response.ok) {
      const error = await parseErrorResponse(response);
      throw new ApiClientError(error.message, error.status, error.code);
    }

    return response.json() as Promise<ContactResponse>;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }
    throw new ApiClientError(formatError(error), undefined, "NETWORK_ERROR");
  }
}
