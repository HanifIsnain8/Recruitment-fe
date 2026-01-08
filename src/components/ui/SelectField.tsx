"use client";

type Option = {
  value: string;
  label: string;
};

interface SelectFieldProps {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

export function SelectField({
  label,
  value,
  options,
  onChange,
  required = false,
  disabled = false,
  placeholder = "Select option",
}: SelectFieldProps) {
  const isSelected = value !== "";

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        required={required}
        className={`
          w-full px-4 py-2.5 border rounded-lg transition
          focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:shadow-sm
          ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"}
          ${isSelected ? "text-gray-900" : "text-gray-400"}
          border-gray-300
        `}
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="text-gray-900">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
