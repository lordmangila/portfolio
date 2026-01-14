import type { ContactRequestBody, ContactResponse } from "../types";

export function createContact(data: ContactRequestBody): ContactResponse {
  return {
    success: true,
    email: data.email,
    message: data.message,
    service: "node",
  };
}
