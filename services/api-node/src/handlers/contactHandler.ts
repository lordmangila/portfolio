import type { FastifyReply, FastifyRequest } from "fastify";
import type { ContactRequestBody } from "../types";
import { sendBadRequest } from "../errors";
import { createContact } from "../services/contactService";

export function contactHandler(
  request: FastifyRequest<{ Body: ContactRequestBody }>,
  reply: FastifyReply
): void {
  const { email, message } = request.body;

  // Validate input
  if (!email || typeof email !== "string" || email.trim().length === 0) {
    sendBadRequest(reply, "Email is required");
    return;
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    sendBadRequest(reply, "Invalid email format");
    return;
  }

  if (!message || typeof message !== "string" || message.trim().length === 0) {
    sendBadRequest(reply, "Message is required");
    return;
  }

  if (message.length > 5000) {
    sendBadRequest(reply, "Message must be less than 5000 characters");
    return;
  }

  const response = createContact(request.body);
  reply.send(response);
}
