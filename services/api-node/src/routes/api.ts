import type { FastifyInstance } from "fastify";
import { aboutHandler } from "../handlers/aboutHandler";
import { contactHandler } from "../handlers/contactHandler";
import { healthHandler } from "../handlers/healthHandler";

// Fastify plugins are commonly async for consistency
// eslint-disable-next-line require-await
export async function apiRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get("/health", healthHandler);
  fastify.get("/about", aboutHandler);
  fastify.post("/contact", contactHandler);
}
