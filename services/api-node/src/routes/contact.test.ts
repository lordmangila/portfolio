import { describe, expect, it } from "vitest";
import Fastify from "fastify";
import { apiRoutes } from "./api";

describe("apiRoutes", () => {
  it("should register POST /contact route", async () => {
    const app = Fastify();

    await app.register(apiRoutes);

    const requestBody = {
      email: "test@example.com",
      message: "Test message",
    };

    const response = await app.inject({
      method: "POST",
      url: "/contact",
      payload: requestBody,
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      success: true,
      email: "test@example.com",
      message: "Test message",
      service: "node",
    });
  });

  it("should handle different contact data", async () => {
    const app = Fastify();

    await app.register(apiRoutes);

    const requestBody = {
      email: "another@example.com",
      message: "Another test message",
    };

    const response = await app.inject({
      method: "POST",
      url: "/contact",
      payload: requestBody,
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      success: true,
      email: "another@example.com",
      message: "Another test message",
      service: "node",
    });
  });
});
