"use client";

import { useEffect, useState } from "react";
import { createOffer } from "@/services/offerServices";
import { Input } from "../ui/input";

export default function CreateOfferModal({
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
  const [salaryAmount, setSalaryAmount] = useState("");
  const [startDate, setStartDate] = useState("");
  const [confirmDeadline, setConfirmDeadline] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await createOffer({
        applicationId,
        salaryAmount: Number(salaryAmount),
        startDate,
        confirmDeadline,
      });

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to create offer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4">Create Job Offer</h3>

        <div className="space-y-4">
          <Input
            label="Salary Amount"
            type="number"
            placeholder="8000000"
            value={salaryAmount}
            onChange={(e) => setSalaryAmount(e.target.value)}
          />

          <Input
            label="Start Work Date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <Input
            label="Confirm Deadline"
            type="date"
            value={confirmDeadline}
            onChange={(e) => setConfirmDeadline(e.target.value)}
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
            className="px-4 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Offer"}
          </button>
        </div>
      </div>
    </div>
  );
}
