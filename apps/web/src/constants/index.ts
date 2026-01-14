/**
 * Application constants
 */

import type { BackendKey } from "@/lib/backends";

export const API_ENDPOINTS = {
  HEALTH: "/health",
  CONTACT: "/contact",
} as const;

export const REQUEST_TIMEOUT = 10000; // 10 seconds

export const BACKEND_DEFAULT: BackendKey = "node";
