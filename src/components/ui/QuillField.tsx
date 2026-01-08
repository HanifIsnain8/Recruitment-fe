"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
});

interface QuillFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export function QuillField({
  label,
  value,
  onChange,
  required = false,
}: QuillFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <div className="bg-white rounded-lg border border-gray-300 text-black overflow-hidden quill-height hover:shadow-sm">
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
