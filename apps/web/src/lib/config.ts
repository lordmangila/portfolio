/**
 * Application configuration
 */

/**
 * Gets the API base URL from environment variables
 * Provides a default in development, throws in production if not set
 */
export function getApiBaseUrl(): string {
  const value = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (value) {
    return value;
  }

  // In development, provide a sensible default
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:8080";
  }

  // In production, throw an error
  throw new Error("Required environment variable NEXT_PUBLIC_API_BASE_URL is not set");
}

export const config = {
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",
} as const;
