"use client";

import { useEffect, useState, useMemo } from "react";
import { getOffersByJob } from "@/services/offerServices";
import { Offer } from "@/types/offer";
import Table from "../ui/Table";
import StatusBadge from "../ui/StatusBadge";
import { Pagination } from "../ui/Pagination";

const PAGE_SIZE = 5;

export default function OffersTab({ jobId }: { jobId: string }) {
  const [data, setData] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!jobId) return;

    setLoading(true);
    getOffersByJob(jobId)
      .then((res) => {
        setData(res);
        setPage(1);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [jobId]);

  const totalPages = Math.ceil(data.length / PAGE_SIZE);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return data.slice(start, start + PAGE_SIZE);
  }, [data, page]);

  if (loading) {
    return <p className="text-gray-500">Loading offers...</p>;
  }

  if (data.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
        <div className="text-center py-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No Offers Available.
          </h3>
          <p className="text-gray-500">
            Offers for this job will appear here.
          </p>
        </div>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Offer, index: number) => (
        <div className="font-medium text-gray-800">
          {(page - 1) * PAGE_SIZE + index + 1}
        </div>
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
        data={paginatedData}
        columns={columns}
        keyExtractor={(item) => item.offerId}
      />

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
