"use client";

import { LucideIcon } from "lucide-react";
import React from "react";

interface FormInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  icon?: LucideIcon;
  error?: string;
  disabled?: boolean;
}

export default function FormInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
  error,
  disabled,
}: FormInputProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="w-5 h-5 text-gray-400" />
          </div>
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full border-2 rounded-xl ${
            Icon ? "pl-10" : "pl-4"
          } pr-4 py-3 text-sm focus:outline-none focus:ring-4 transition-all duration-150 disabled:bg-gray-50 disabled:cursor-not-allowed ${
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-500/10"
              : "border-gray-200 focus:border-blue-500 focus:ring-blue-500/10"
          }`}
        />

        {error && (
          <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
            <span>{error}</span>
          </p>
        )}
      </div>
    </div>
  );
}
