import type { AboutResponse } from "../types";

export function getAbout(): AboutResponse {
  return {
    name: "Your Name",
    backend: "Node.js (Fastify)",
  };
}
