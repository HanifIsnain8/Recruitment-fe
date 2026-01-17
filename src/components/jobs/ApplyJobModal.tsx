"use client";

import { XMarkIcon, ArrowUpTrayIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

interface ApplyJobModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: { motivation?: File; cv?: File; portfolio?: File }) => void;
}

export default function ApplyJobModal({
  open,
  onClose,
  onSubmit,
}: ApplyJobModalProps) {
  const [formData, setFormData] = useState<{
    motivation?: File;
    cv?: File;
    portfolio?: File;
  }>({});
  const MAX_SIZE = 10 * 1024 * 1024;

  if (!open) return null;

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "motivation" | "cv" | "portfolio",
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Only PDF files are allowed");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_SIZE) {
      alert("File size must be less than 10MB");
      e.target.value = "";
      return;
    }

    setFormData((prev) => ({ ...prev, [field]: file }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gray-100">
          <h2 className="text-xl text-gray-900 font-semibold">
            Apply Position
          </h2>
          <button onClick={onClose}>
            <XMarkIcon className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {[
            {
              id: "motivation",
              label: "Motivation Letter",
              field: "motivation",
            },
            { id: "cv", label: "CV", field: "cv" },
            { id: "portfolio", label: "Portfolio", field: "portfolio" },
          ].map((item) => (
            <div key={item.id}>
              <label className="block text-sm text-gray-900 font-medium mb-2">
                {item.label}
              </label>

              <div className="border-2 border-dashed rounded-lg p-2 text-center">
                <input
                  id={item.id}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) =>
                    handleFileChange(
                      e,
                      item.field as "motivation" | "cv" | "portfolio",
                    )
                  }
                />
                <label htmlFor={item.id} className="cursor-pointer">
                  <ArrowUpTrayIcon className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-500">
                    <span className="text-gray-700 font-medium">
                      Drag file here
                    </span>{" "}
                    or <span className="text-blue-500">browse file</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-1">PDF (Max 10MB)</p>

                  {formData[item.field as keyof typeof formData] && (
                    <p className="text-xs text-green-600 mt-2">
                      ✓ {formData[item.field as keyof typeof formData]?.name}
                    </p>
                  )}
                </label>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 px-8 py-4 border-t bg-white">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            Apply Job
          </button>
        </div>
      </div>
    </div>
  );
}
