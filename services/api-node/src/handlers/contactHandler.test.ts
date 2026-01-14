import { describe, expect, it, vi } from "vitest";
import type { FastifyReply, FastifyRequest } from "fastify";
import { contactHandler } from "./contactHandler";
import * as contactService from "../services/contactService";
import type { ContactRequestBody } from "../types";

describe("contactHandler", () => {
  it("should call createContact service with request body and return response", async () => {
    const mockRequestBody: ContactRequestBody = {
      email: "test@example.com",
      message: "Test message",
    };

    const mockRequest = {
      body: mockRequestBody,
    } as FastifyRequest<{ Body: ContactRequestBody }>;

    const mockReply = {
      send: vi.fn().mockReturnThis(),
    } as unknown as FastifyReply;

    const mockCreateContact = vi.spyOn(contactService, "createContact");
    mockCreateContact.mockReturnValue({
      success: true,
      email: "test@example.com",
      message: "Test message",
    });

    await contactHandler(mockRequest, mockReply);

    expect(mockCreateContact).toHaveBeenCalledOnce();
    expect(mockCreateContact).toHaveBeenCalledWith(mockRequestBody);
    expect(mockReply.send).toHaveBeenCalledWith({
      success: true,
      email: "test@example.com",
      message: "Test message",
    });
  });
});
