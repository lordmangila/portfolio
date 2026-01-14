import type { FastifyInstance } from "fastify";
import { contactHandler } from "../handlers/contactHandler";

export function contactRoutes(fastify: FastifyInstance) {
  fastify.post("/contact", contactHandler);
}
