import { describe, expect, it } from "vitest";
import { createContact } from "./contactService";
import type { ContactRequestBody } from "../types";

describe("contactService", () => {
  describe("createContact", () => {
    it("should create contact response with provided data", () => {
      const requestBody: ContactRequestBody = {
        email: "test@example.com",
        message: "Hello, this is a test message",
      };

      const result = createContact(requestBody);

      expect(result).toEqual({
        success: true,
        email: "test@example.com",
        message: "Hello, this is a test message",
        service: "node",
      });
    });

    it("should always return success as true", () => {
      const requestBody: ContactRequestBody = {
        email: "another@example.com",
        message: "Another message",
      };

      const result = createContact(requestBody);
      expect(result.success).toBe(true);
    });

    it("should return the email from request body", () => {
      const requestBody: ContactRequestBody = {
        email: "user@example.com",
        message: "Test message",
      };

      const result = createContact(requestBody);
      expect(result.email).toBe("user@example.com");
    });

    it("should return the message from request body", () => {
      const requestBody: ContactRequestBody = {
        email: "user@example.com",
        message: "Custom message content",
      };

      const result = createContact(requestBody);
      expect(result.message).toBe("Custom message content");
    });
  });
});
