/**
 * Component for selecting backend implementation
 */

import { memo } from "react";
import { BackendKey, backends } from "@/lib/backends";

interface BackendSelectorProps {
  value: BackendKey;
  onChange: (value: BackendKey) => void;
}

/**
 * Select component for choosing which backend to interact with
 */
function BackendSelector({ value, onChange }: BackendSelectorProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as BackendKey);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <label
        htmlFor="backend-select"
        className="text-sm font-semibold text-gray-700 dark:text-gray-300 sm:min-w-[140px]"
      >
        Select Backend
      </label>

      <select
        id="backend-select"
        value={value}
        onChange={handleChange}
        className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-medium focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:border-transparent transition-all duration-200 cursor-pointer hover:border-gray-400 dark:hover:border-gray-600"
        aria-label="Backend selection"
      >
        {Object.entries(backends).map(([key, backend]) => (
          <option key={key} value={key}>
            {backend.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default memo(BackendSelector);
