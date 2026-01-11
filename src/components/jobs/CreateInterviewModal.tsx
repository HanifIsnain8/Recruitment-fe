"use client";

import { useState } from "react";
import { createInterview } from "@/services/interviewServices";
import { Input } from "../ui/input";

export default function CreateInterviewModal({
  open,
  applicationId,
  onClose,
  onSuccess,
}: {
  open: boolean;
  applicationId: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [interviewType, setInterviewType] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await createInterview({
        applicationId,
        interviewType,
        scheduledAt: new Date(scheduledAt).toISOString(),
        meetingLink,
      });

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg p-6 text-gray-900 shadow-lg">
        <h3 className="text-lg font-semibold mb-4">Schedule Interview</h3>

        <div className="space-y-4">
          <Input
            label="Interview Type"
            placeholder="Mengenal lebih jauh"
            value={interviewType}
            onChange={(e) => setInterviewType(e.target.value)}
          />

          <Input
            label="Scheduled At"
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
          />

          <Input
            label="Meeting Link"
            placeholder="https://zoom.us/..."
            value={meetingLink}
            onChange={(e) => setMeetingLink(e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Create Interview"}
          </button>
        </div>
      </div>
    </div>
  );
}
