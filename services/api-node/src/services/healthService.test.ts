import { describe, expect, it } from "vitest";
import { getHealth } from "./healthService";

describe("healthService", () => {
  describe("getHealth", () => {
    it("should return health status with service name", () => {
      const result = getHealth();

      expect(result).toEqual({
        status: "ok",
        service: "node",
      });
    });

    it("should have correct status value", () => {
      const result = getHealth();
      expect(result.status).toBe("ok");
    });

    it("should have correct service value", () => {
      const result = getHealth();
      expect(result.service).toBe("node");
    });
  });
});
