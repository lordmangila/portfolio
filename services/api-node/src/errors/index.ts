import type { FastifyReply, FastifyRequest } from "fastify";

export interface ErrorResponse {
  error: string;
  status_code: number;
}

export function sendError(reply: FastifyReply, statusCode: number, message: string): void {
  const errorResponse: ErrorResponse = {
    error: message,
    status_code: statusCode,
  };
  reply.status(statusCode).send(errorResponse);
}

export function sendBadRequest(reply: FastifyReply, message: string): void {
  sendError(reply, 400, message);
}

export function sendNotFound(reply: FastifyReply, message: string): void {
  sendError(reply, 404, message);
}

export function sendInternalError(reply: FastifyReply, message: string): void {
  sendError(reply, 500, message);
}

// Error handler plugin
export function errorHandler(
  error: Error & { statusCode?: number; validation?: unknown },
  request: FastifyRequest,
  reply: FastifyReply
): void {
  request.log.error(error);

  // Handle validation errors (Fastify validation errors)
  if (error.validation) {
    reply.status(400).send({
      error: "Validation error",
      status_code: 400,
      details: error.validation,
    });
    return;
  }

  // Use status code from error if available, otherwise default to 500
  const statusCode = error.statusCode || 500;
  reply.status(statusCode).send({
    error: statusCode === 500 ? "Internal server error" : error.message,
    status_code: statusCode,
  });
}
