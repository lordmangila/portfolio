import type { FastifyInstance } from "fastify";
import { healthHandler } from "../handlers/healthHandler";

export function healthRoutes(fastify: FastifyInstance) {
  fastify.get("/health", healthHandler);
}
