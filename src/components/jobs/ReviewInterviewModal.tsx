"use client";

import { useState, useEffect } from "react";

interface ReviewInterviewModalProps {
  open: boolean;
  loading?: boolean;
  initialNotes?: string;
  onClose: () => void;
  onConfirm: (notes: string) => void;
}

export default function ReviewInterviewModal({
  open,
  loading = false,
  initialNotes,
  onClose,
  onConfirm,
}: ReviewInterviewModalProps) {
  const [notes, setNotes] = useState("");
  
  useEffect(() => {
    if (open) {
      setNotes(initialNotes ?? "");
    }
  }, [open, initialNotes]);

  if (!open) return null;

  const handleConfirm = () => {
    if (!notes.trim()) return;
    onConfirm(notes);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {initialNotes ? "Edit Review Interview" : "Review Interview"}
        </h3>

        <p className="text-sm text-gray-500 mb-4">Notes</p>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          className="w-full border rounded-lg p-3 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          placeholder="Enter notes..."
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            disabled={!notes.trim() || loading}
            onClick={handleConfirm}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading
              ? "Saving..."
              : initialNotes
              ? "Update Review"
              : "Save Review"}
          </button>
        </div>
      </div>
    </div>
  );
}
