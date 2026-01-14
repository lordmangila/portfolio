/**
 * Custom hook for contact form operations
 */

import { useState, useCallback } from "react";
import { BackendKey } from "@/lib/backends";
import { sendContact, type ContactPayload } from "@/lib/api";
import type { ContactResponse } from "@/types/api";
import { formatError, isValidEmail } from "@/lib/utils";

interface UseContactFormReturn {
  data: ContactResponse | null;
  error: string | null;
  loading: boolean;
  submit: (backend: BackendKey, payload: ContactPayload) => Promise<void>;
  reset: () => void;
  validate: (payload: ContactPayload) => { valid: boolean; errors: Record<string, string> };
}

/**
 * Hook for managing contact form state and submission
 */
export function useContactForm(): UseContactFormReturn {
  const [data, setData] = useState<ContactResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = useCallback(
    (payload: ContactPayload): { valid: boolean; errors: Record<string, string> } => {
      const errors: Record<string, string> = {};

      if (!payload.name.trim()) {
        errors.name = "Name is required";
      }

      if (!payload.email.trim()) {
        errors.email = "Email is required";
      } else if (!isValidEmail(payload.email)) {
        errors.email = "Please enter a valid email address";
      }

      if (!payload.message.trim()) {
        errors.message = "Message is required";
      } else if (payload.message.trim().length < 10) {
        errors.message = "Message must be at least 10 characters";
      }

      return {
        valid: Object.keys(errors).length === 0,
        errors,
      };
    },
    []
  );

  const submit = useCallback(async (backend: BackendKey, payload: ContactPayload) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await sendContact(backend, payload);
      setData(result);
    } catch (err) {
      setError(formatError(err));
      throw err; // Re-throw to allow component to handle if needed
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { data, error, loading, submit, reset, validate };
}
