/**
 * Architecture diagram component - clean visual representation
 */

export default function ArchitectureDiagram() {
  return (
    <div className="space-y-6">
      {/* Architecture Flow */}
      <div className="flex flex-col items-center space-y-4">
        {/* Frontend */}
        <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg px-6 py-4 min-w-[200px] text-center">
          <div className="font-semibold text-blue-900 dark:text-blue-100">Next.js</div>
          <div className="text-sm text-blue-600 dark:text-blue-400">Frontend</div>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center">
          <svg
            className="w-6 h-6 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>

        {/* Gateway */}
        <div className="bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-800 rounded-lg px-6 py-4 min-w-[200px] text-center">
          <div className="font-semibold text-purple-900 dark:text-purple-100">Traefik</div>
          <div className="text-sm text-purple-600 dark:text-purple-400">API Gateway</div>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center">
          <svg
            className="w-6 h-6 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>

        {/* Backends Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
          <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg px-4 py-3 text-center">
            <div className="font-semibold text-green-900 dark:text-green-100 text-sm">Node.js</div>
            <div className="text-xs text-green-600 dark:text-green-400">Fastify</div>
          </div>
          <div className="bg-cyan-50 dark:bg-cyan-950 border border-cyan-200 dark:border-cyan-800 rounded-lg px-4 py-3 text-center">
            <div className="font-semibold text-cyan-900 dark:text-cyan-100 text-sm">Go</div>
            <div className="text-xs text-cyan-600 dark:text-cyan-400">net/http</div>
          </div>
          <div className="bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-lg px-4 py-3 text-center">
            <div className="font-semibold text-orange-900 dark:text-orange-100 text-sm">PHP</div>
            <div className="text-xs text-orange-600 dark:text-orange-400">Laravel</div>
          </div>
          <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg px-4 py-3 text-center">
            <div className="font-semibold text-red-900 dark:text-red-100 text-sm">Rust</div>
            <div className="text-xs text-red-600 dark:text-red-400">Axum</div>
          </div>
        </div>
      </div>
    </div>
  );
}
