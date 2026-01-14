/**
 * Component for displaying backend information card
 */

import { memo } from "react";
import { BackendKey, backends } from "@/lib/backends";

interface BackendCardProps {
  backendKey: BackendKey;
}

/**
 * Card component displaying information about a backend implementation
 */
function BackendCard({ backendKey }: BackendCardProps) {
  const backend = backends[backendKey];

  return (
    <article className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 lg:p-8 space-y-5 hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300">
      <div className="space-y-1.5">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{backend.name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Framework:{" "}
          <span className="text-gray-700 dark:text-gray-300 font-medium">{backend.framework}</span>
        </p>
      </div>

      <div className="space-y-2">
        <p className="font-medium text-gray-900 dark:text-gray-100">{backend.purpose}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{backend.why}</p>
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 uppercase tracking-wide">
          Use Cases
        </h4>
        <ul className="space-y-2">
          {backend.examples.map((example) => (
            <li
              key={example}
              className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
            >
              <span className="text-gray-400 dark:text-gray-600 mt-1.5">•</span>
              <span>{example}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default memo(BackendCard);
