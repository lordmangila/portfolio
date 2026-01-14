/**
 * Design Decisions section
 */

export default function DesignDecisions() {
  return (
    <section className="space-y-5">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Design Decisions
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Rationale behind architectural choices
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 lg:p-8 space-y-8 shadow-sm">
        <article className="space-y-1.5">
          <h3 className="font-semibold text-base text-gray-900 dark:text-gray-100">
            Why a single API gateway?
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            The API gateway centralizes routing, prefix handling, and cross-cutting concerns,
            allowing backend services to remain simple and unaware of external URLs or clients.
          </p>
        </article>

        <article className="space-y-2">
          <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">
            Why a polyglot backend?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Different workloads benefit from different language strengths. This architecture allows
            each service to be implemented in the most suitable language without impacting the
            frontend or other services.
          </p>
        </article>

        <article className="space-y-2">
          <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">
            Why a shared API contract?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            All backends expose the same endpoints and response shapes, enabling runtime switching
            and ensuring the frontend remains decoupled from implementation details.
          </p>
        </article>

        <article className="space-y-2">
          <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">
            Why keep backend routes prefix-free?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Backends do not know they are mounted behind
            <code className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm text-gray-900 dark:text-gray-100 mx-1">
              /api/&lt;service&gt;
            </code>
            . This responsibility belongs to the gateway, keeping services portable and easy to
            deploy independently.
          </p>
        </article>
      </div>
    </section>
  );
}
