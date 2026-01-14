import { describe, expect, it } from "vitest";
import Fastify from "fastify";
import { apiRoutes } from "./api";

describe("apiRoutes", () => {
  it("should register GET /health route", async () => {
    const app = Fastify();

    await app.register(apiRoutes);

    const response = await app.inject({
      method: "GET",
      url: "/health",
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      status: "ok",
      service: "node",
    });
  });
});
