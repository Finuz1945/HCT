"use client";

import { FunnelIcon } from "@heroicons/react/24/outline";

type NewsHeaderProps = {
  title?: string;
  perPage: number;
  onPerPageChange: (value: number) => void;
  onFilterClick?: () => void;
};

export default function NewsHeader({ title = "News Posted", perPage, onPerPageChange, onFilterClick }: NewsHeaderProps) {
  return (
    <div className="flex items-center justify-between bg-gray-100 px-6 py-4 rounded-t-xl border-b">
      {/* LEFT */}
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {/* SHOWING */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>Showing</span>
          <select value={perPage} onChange={(e) => onPerPageChange(Number(e.target.value))} className="border rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400">
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
        </div>

        {/* FILTER BUTTON */}
        <button onClick={onFilterClick} className="flex items-center gap-2 border px-3 py-1.5 rounded-md text-sm text-gray-700 hover:bg-gray-200 transition">
          <FunnelIcon className="w-4 h-4" />
          Filter
        </button>
      </div>
    </div>
  );
}
