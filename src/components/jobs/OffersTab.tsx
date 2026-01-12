"use client";

import { useEffect, useState } from "react";
import { getOffersByJob } from "@/services/offerServices";
import { Offer } from "@/types/offer";
import Table from "../ui/Table";
import StatusBadge from "../ui/StatusBadge";

export default function OffersTab({ jobId }: { jobId: string }) {
  const [data, setData] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!jobId) return;

    getOffersByJob(jobId)
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [jobId]);

  if (loading) {
    return <p className="text-gray-500">Loading offers...</p>;
  }

  if (data.length === 0) {
    return <p className="text-gray-500">No offers available.</p>;
  }

  const columns = [
    {
      header: "No",
      render: (_: Offer, index: number) => (
        <div className="font-medium text-gray-800">{index + 1}</div>
      ),
    },
    {
      header: "Name",
      render: (item: Offer) => (
        <>
          <div className="font-medium text-gray-800">
            {item.application.user.profile.fullName}
          </div>
          <div className="text-xs text-gray-500">
            {item.application.user.email}
          </div>
        </>
      ),
    },
    {
      header: "Salary",
      render: (item: Offer) => (
        <div className="font-medium text-gray-800">
          Rp {item.salaryAmount.toLocaleString("id-ID")}
        </div>
      ),
    },
    {
      header: "Start Work",
      render: (item: Offer) => (
        <div className="font-medium text-gray-800">
          {new Date(item.startDate).toLocaleString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      ),
    },
    {
      header: "Deadline",
      render: (item: Offer) => (
        <div className="font-medium text-gray-800">
          {new Date(item.confirmDeadline).toLocaleString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      ),
    },
    {
      header: "Status",
      render: (item: Offer) => <StatusBadge status={item.status} />,
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg text-gray-900 font-semibold mb-4">Offers</h3>
      </div>

      <Table
        data={data}
        columns={columns}
        keyExtractor={(item) => item.offerId}
      />
    </div>
  );
}
