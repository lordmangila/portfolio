import { describe, expect, it, vi } from "vitest";
import type { FastifyReply, FastifyRequest } from "fastify";
import { healthHandler } from "./healthHandler";
import * as healthService from "../services/healthService";

describe("healthHandler", () => {
  it("should call getHealth service and return response", async () => {
    const mockRequest = {} as FastifyRequest;
    const mockReply = {
      send: vi.fn().mockReturnThis(),
    } as unknown as FastifyReply;

    const mockGetHealth = vi.spyOn(healthService, "getHealth");
    mockGetHealth.mockReturnValue({
      status: "ok",
      service: "node",
    });

    await healthHandler(mockRequest, mockReply);

    expect(mockGetHealth).toHaveBeenCalledOnce();
    expect(mockReply.send).toHaveBeenCalledWith({
      status: "ok",
      service: "node",
    });
  });
});
