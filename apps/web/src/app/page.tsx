"use client";

import { useState, useCallback } from "react";
import BackendCard from "@/components/BackendCard";
import BackendSelector from "@/components/BackendSelector";
import ApiResponse from "@/components/ApiResponse";
import ContactForm from "@/components/ContactForm";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import DesignDecisions from "@/components/DesignDecisions";
import { backends, BackendKey } from "@/lib/backends";
import { useHealthCheck } from "@/hooks/useHealthCheck";
import { BACKEND_DEFAULT } from "@/constants";
import type { HealthCheckResponse } from "@/types/api";

/**
 * Home page component
 */
export default function Home() {
  const [selectedBackend, setSelectedBackend] = useState<BackendKey>(BACKEND_DEFAULT);
  const {
    data: healthData,
    error: healthError,
    loading: healthLoading,
    execute: executeHealthCheck,
    reset: resetHealthCheck,
  } = useHealthCheck();

  const handleHealthCheck = useCallback(() => {
    executeHealthCheck(selectedBackend);
  }, [selectedBackend, executeHealthCheck]);

  const handleBackendChange = useCallback(
    (backend: BackendKey) => {
      setSelectedBackend(backend);
      resetHealthCheck();
    },
    [resetHealthCheck]
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 space-y-16">
        {/* Hero Section */}
        <section className="space-y-4">
          <div className="space-y-3 max-w-4xl">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Polyglot Backend Architecture
            </h1>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
              This portfolio demonstrates how different backend languages can be used intentionally
              behind a single API gateway, based on workload characteristics rather than preference.
            </p>
          </div>
        </section>

        {/* Interactive Demo Section - Main Functionality First */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Try It Out</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Interact with different backend implementations
            </p>
          </div>

          <div className="space-y-8">
            <BackendCard backendKey={selectedBackend} />

            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
              <BackendSelector value={selectedBackend} onChange={handleBackendChange} />
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Health Check */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Health Check
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Verify backend service status
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleHealthCheck}
                  disabled={healthLoading}
                  className="w-full px-5 py-3 rounded-lg bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 font-medium hover:bg-gray-800 dark:hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                  aria-busy={healthLoading}
                >
                  {healthLoading ? "Checking..." : "Check Health"}
                </button>
                <ApiResponse
                  data={healthData as HealthCheckResponse | null}
                  error={healthError}
                  loading={healthLoading}
                />
              </div>

              {/* Contact Form */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Contact Form
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Send a message to the backend
                  </p>
                </div>
                <ContactForm backend={selectedBackend} />
              </div>
            </div>
          </div>
        </section>

        {/* Architecture Overview */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
              Architecture Overview
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Understanding the system design
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 lg:p-12 shadow-sm">
            <ArchitectureDiagram />
          </div>
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">
            The frontend communicates with a single API gateway. Requests are routed by path prefix
            to multiple backend implementations, each written in a different language but conforming
            to the same API contract.
          </p>
        </section>

        {/* Design Decisions */}
        <section>
          <DesignDecisions />
        </section>
      </div>
    </main>
  );
}
