/**
 * Contact form component with validation and error handling
 */

"use client";

import { useState, useCallback, useEffect, memo } from "react";
import { BackendKey } from "@/lib/backends";
import { useContactForm } from "@/hooks/useContactForm";
import type { ContactPayload } from "@/lib/api";
import ApiResponse from "./ApiResponse";
import type { ContactResponse } from "@/types/api";

interface ContactFormProps {
  backend: BackendKey;
}

const INITIAL_FORM_STATE: ContactPayload = {
  name: "Demo User",
  email: "demo@example.com",
  message: "Hello from the Next.js frontend!",
};

/**
 * Contact form component with client-side validation
 */
function ContactForm({ backend }: ContactFormProps) {
  const { data, error, loading, submit, validate, reset } = useContactForm();
  const [form, setForm] = useState<ContactPayload>(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Reset form response when backend changes
  useEffect(() => {
    reset();
  }, [backend, reset]);

  const updateField = useCallback(
    (key: keyof ContactPayload, value: string) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      // Clear error when user starts typing
      if (fieldErrors[key]) {
        setFieldErrors((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
      }
    },
    [fieldErrors]
  );

  const handleBlur = useCallback(
    (key: keyof ContactPayload) => {
      setTouched((prev) => ({ ...prev, [key]: true }));
      const validation = validate(form);
      if (!validation.valid && validation.errors[key]) {
        setFieldErrors((prev) => ({ ...prev, [key]: validation.errors[key] }));
      }
    },
    [form, validate]
  );

  const handleSubmit = useCallback(async () => {
    const validation = validate(form);
    setFieldErrors(validation.errors);

    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      message: true,
    });

    if (!validation.valid) {
      return;
    }

    try {
      await submit(backend, form);
    } catch {
      // Error is handled by the hook
    }
  }, [form, backend, submit, validate]);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Contact Demo</h3>
        <p className="text-gray-600 dark:text-gray-400 text-xs">
          Sends{" "}
          <code className="font-mono bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-gray-900 dark:text-gray-100 text-xs">
            POST /contact
          </code>{" "}
          to the selected backend.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Name <span className="text-red-500 dark:text-red-400">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            className={`border rounded-lg px-4 py-2.5 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:border-transparent transition-all duration-200 ${
              touched.name && fieldErrors.name
                ? "border-red-500 dark:border-red-400"
                : "border-gray-300 dark:border-gray-700"
            }`}
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            {...(touched.name &&
              fieldErrors.name && { "aria-invalid": true, "aria-describedby": "name-error" })}
            suppressHydrationWarning
          />
          {touched.name && fieldErrors.name && (
            <p
              id="name-error"
              className="text-sm text-red-600 dark:text-red-400 font-medium"
              role="alert"
            >
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Email <span className="text-red-500 dark:text-red-400">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            className={`border rounded-lg px-4 py-2.5 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:border-transparent transition-all duration-200 ${
              touched.email && fieldErrors.email
                ? "border-red-500 dark:border-red-400"
                : "border-gray-300 dark:border-gray-700"
            }`}
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            {...(touched.email &&
              fieldErrors.email && { "aria-invalid": true, "aria-describedby": "email-error" })}
            suppressHydrationWarning
          />
          {touched.email && fieldErrors.email && (
            <p
              id="email-error"
              className="text-sm text-red-600 dark:text-red-400 font-medium"
              role="alert"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="space-y-2 md:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Message <span className="text-red-500 dark:text-red-400">*</span>
          </label>
          <textarea
            id="contact-message"
            className={`border rounded-lg px-4 py-2.5 w-full min-h-[110px] bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:border-transparent resize-y transition-all duration-200 ${
              touched.message && fieldErrors.message
                ? "border-red-500 dark:border-red-400"
                : "border-gray-300 dark:border-gray-700"
            }`}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            {...(touched.message &&
              fieldErrors.message && { "aria-invalid": true, "aria-describedby": "message-error" })}
            suppressHydrationWarning
          />
          {touched.message && fieldErrors.message && (
            <p
              id="message-error"
              className="text-sm text-red-600 dark:text-red-400 font-medium"
              role="alert"
            >
              {fieldErrors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        className="w-full px-5 py-3 rounded-lg bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 font-medium hover:bg-gray-800 dark:hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
        aria-busy={loading}
      >
        {loading ? "Sending..." : "Send Contact"}
      </button>

      {(data || error) && (
        <div className="mt-4">
          <ApiResponse data={data as ContactResponse | null} error={error} loading={loading} />
        </div>
      )}
    </div>
  );
}

export default memo(ContactForm);
