import type { FastifyReply, FastifyRequest } from "fastify";
import { getAbout } from "../services/aboutService";

export function aboutHandler(_request: FastifyRequest, reply: FastifyReply) {
  const response = getAbout();
  return reply.send(response);
}
