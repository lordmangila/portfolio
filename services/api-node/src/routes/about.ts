import type { FastifyInstance } from "fastify";
import { aboutHandler } from "../handlers/aboutHandler";

export function aboutRoutes(fastify: FastifyInstance) {
  fastify.get("/about", aboutHandler);
}
