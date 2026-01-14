import type { HealthResponse } from "../types";

export function getHealth(): HealthResponse {
  return {
    status: "ok",
    service: "node",
  };
}
