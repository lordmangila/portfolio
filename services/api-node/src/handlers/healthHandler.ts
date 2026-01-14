import type { FastifyReply, FastifyRequest } from "fastify";
import { getHealth } from "../services/healthService";

export function healthHandler(_request: FastifyRequest, reply: FastifyReply) {
  const response = getHealth();
  return reply.send(response);
}
