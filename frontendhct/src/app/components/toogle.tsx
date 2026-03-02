"use client";

import React from "react";

type CookieItemProps = {
  label: string;
  checked: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
};

export default function CookieItem({ label, checked, onChange, disabled = false }: CookieItemProps) {
  return (
    <div className="mb-4 flex items-center justify-between gap-5 rounded-xl bg-[#f1e6d4] px-10 py-5">
      <div>
        <p className="font-semibold text-gray-900">{label}</p>
      </div>

      <label className={`relative inline-flex items-center ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}>
        <input type="checkbox" className="sr-only" checked={checked} disabled={disabled} onChange={(e) => onChange?.(e.target.checked)} />

        {/* Toggle Background */}
        <div
          className={`w-11 h-6 rounded-full transition
            ${checked ? "bg-green-500" : "bg-gray-300"}
            ${disabled ? "opacity-60" : ""}
          `}
        >
          {/* Toggle Knob */}
          <div
            className={`h-5 w-5 bg-white rounded-full transition-transform duration-200
              ${checked ? "translate-x-5" : "translate-x-0"}
              mt-0.5 ml-0.5
            `}
          />
        </div>
      </label>
    </div>
  );
}
