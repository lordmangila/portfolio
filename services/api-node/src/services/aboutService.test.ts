import { describe, expect, it } from "vitest";
import { getAbout } from "./aboutService";

describe("aboutService", () => {
  describe("getAbout", () => {
    it("should return about information", () => {
      const result = getAbout();

      expect(result).toEqual({
        name: "Your Name",
        backend: "Node.js (Fastify)",
      });
    });

    it("should have name field", () => {
      const result = getAbout();
      expect(result.name).toBe("Your Name");
    });

    it("should have backend field", () => {
      const result = getAbout();
      expect(result.backend).toBe("Node.js (Fastify)");
    });
  });
});
