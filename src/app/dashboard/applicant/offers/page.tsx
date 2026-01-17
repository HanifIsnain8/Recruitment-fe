"use client";

import { useEffect, useState, useMemo } from "react";
import {
  getOfferByUserId,
  rejectOffer,
  acceptOffer,
} from "@/services/offerServices";
import { Offer } from "@/types/offer";
import StatusBadge from "@/components/ui/StatusBadge";
import Table from "@/components/ui/Table";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Pagination } from "@/components/ui/Pagination";

const PAGE_SIZE = 5;

export default function UserOffersPage({}: {}) {
  const [data, setData] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
  const [showRejectingConfirm, setShowRejectingConfirm] = useState(false);
  const [rejecting, setRejecting] = useState(false);
  const [showAcceptingConfirm, setShowAcceptingConfirm] = useState(false);
  const [accepting, setAccepting] = useState(false);

  const fetchOffers = async () => {
    setLoading(true);
    try {
      const res = await getOfferByUserId();
      setData(res);
      setPage(1); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const totalPages = Math.ceil(data.length / PAGE_SIZE);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return data.slice(start, start + PAGE_SIZE);
  }, [data, page]);

  const handleRejectOffer = async () => {
    if (!selectedOfferId) return;

    try {
      setRejecting(true);
      await rejectOffer(selectedOfferId);
      await fetchOffers();
      setShowRejectingConfirm(false);
    } catch (err: any) {
      alert(err.response?.data?.message);
      fetchOffers();
      setShowRejectingConfirm(false);
    } finally {
      setRejecting(false);
      setSelectedOfferId(null);
    }
  };

  const handleAcceptOffer = async () => {
    if (!selectedOfferId) return;

    try {
      setAccepting(true);
      await acceptOffer(selectedOfferId);
      await fetchOffers();
      setShowAcceptingConfirm(false);
    } catch (err) {
      console.error(err);
    } finally {
      setAccepting(false);
      setSelectedOfferId(null);
    }
  };

  if (loading) {
    return <LoadingSpinner size="xl" />;
  }

  if (data.length === 0) {
    return <p className="text-gray-500">No offers available.</p>;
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
      header: "Job",
      render: (item: Offer) => (
        <>
          <div className="font-medium text-gray-800">
            {item.application.job.title}
          </div>
          <div className="text-xs text-gray-500">
            {item.application.job.jobType}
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
          })}
        </div>
      ),
    },
    {
      header: "Status",
      render: (item: Offer) => <StatusBadge status={item.status} />,
    },
    {
      header: "Action",
      render: (item: Offer) =>
        item.status === "PENDING" ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedOfferId(item.offerId);
                setShowAcceptingConfirm(true);
              }}
              className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 rounded-md hover:bg-green-100 transition-colors"
            >
              Accept
            </button>
            <button
              onClick={() => {
                setSelectedOfferId(item.offerId);
                setShowRejectingConfirm(true);
              }}
              className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
            >
              Reject
            </button>
          </div>
        ) : (
          <span className="text-sm text-gray-400">No actions</span>
        ),
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg text-gray-900 font-semibold mb-4">
          Offers
        </h3>
      </div>

      <Table
        data={paginatedData}
        columns={columns}
        keyExtractor={(item) => item.offerId}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      <ConfirmDialog
        open={showRejectingConfirm}
        title="Reject Offer"
        description="Are you sure you want to reject this offer? This action cannot be undone."
        confirmText={rejecting ? "Rejecting..." : "Yes, Reject"}
        danger
        onCancel={() => setShowRejectingConfirm(false)}
        onConfirm={handleRejectOffer}
      />

      <ConfirmDialog
        open={showAcceptingConfirm}
        title="Accept Offer"
        description="Are you sure you want to accept this offer?"
        confirmText={accepting ? "Accepting..." : "Yes, Accept"}
        onCancel={() => setShowAcceptingConfirm(false)}
        onConfirm={handleAcceptOffer}
      />
    </div>
  );
}
