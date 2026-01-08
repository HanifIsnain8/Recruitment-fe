"use client";

interface DateTimeFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  min?: string;
}

export function DateTimeField({
  label,
  value,
  onChange,
  required = false,
  min,
}: DateTimeFieldProps) {
  const isFilled = value !== "";

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <input
        type="datetime-local"
        value={value}
        min={min}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className={`
          w-full px-4 py-2.5 border rounded-lg transition
          focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:shadow-sm
          ${isFilled ? "text-gray-900" : "text-gray-400"}
          border-gray-300
        `}
      />
    </div>
  );
}
