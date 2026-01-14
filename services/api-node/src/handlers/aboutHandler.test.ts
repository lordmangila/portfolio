import { describe, expect, it, vi } from "vitest";
import type { FastifyReply, FastifyRequest } from "fastify";
import { aboutHandler } from "./aboutHandler";
import * as aboutService from "../services/aboutService";

describe("aboutHandler", () => {
  it("should call getAbout service and return response", async () => {
    const mockRequest = {} as FastifyRequest;
    const mockReply = {
      send: vi.fn().mockReturnThis(),
    } as unknown as FastifyReply;

    const mockGetAbout = vi.spyOn(aboutService, "getAbout");
    mockGetAbout.mockReturnValue({
      name: "Your Name",
      backend: "Node.js (Fastify)",
    });

    await aboutHandler(mockRequest, mockReply);

    expect(mockGetAbout).toHaveBeenCalledOnce();
    expect(mockReply.send).toHaveBeenCalledWith({
      name: "Your Name",
      backend: "Node.js (Fastify)",
    });
  });
});
