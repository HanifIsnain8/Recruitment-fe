"use client";

import { useEffect, useState, useMemo } from "react";
import {
  getInterviewsByUserId,
  reschduleRequest,
} from "@/services/interviewServices";
import { Interview } from "@/types/interview";
import StatusBadge from "@/components/ui/StatusBadge";
import Table from "@/components/ui/Table";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { Pagination } from "@/components/ui/Pagination";

const PAGE_SIZE = 5;

export default function UserInterviewsPage() {
  const [allData, setAllData] = useState<Interview[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [selectedInterviewId, setSelectedInterviewId] = useState<string | null>(
    null
  );
  const [showRequestReschedule, setShowRequestReschedule] = useState(false);

  const fetchInterviews = async () => {
    setLoading(true);
    try {
      const res = await getInterviewsByUserId();
      setAllData(res);
      setPage(1);
    } finally {
      setLoading(false);
    }
  };

  const handleRescheduleRequest = async () => {
    if (!selectedInterviewId) return;

    setLoading(true);
    try {
      await reschduleRequest(selectedInterviewId);
      await fetchInterviews();
      setShowRequestReschedule(false);
      setSelectedInterviewId(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const totalPages = Math.ceil(allData.length / PAGE_SIZE);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    return allData.slice(start, end);
  }, [allData, page]);

  if (loading) {
    return <LoadingSpinner size="xl" />;
  }

  if (allData.length === 0) {
    return <p className="text-gray-500">No interviews scheduled.</p>;
  }

  const columns = [
    {
      header: "No",
      render: (_: Interview, index: number) => (
        <div className="font-medium text-gray-800">
          {(page - 1) * PAGE_SIZE + index + 1}
        </div>
      ),
    },
    {
      header: "Job",
      render: (item: Interview) => (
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
      header: "Interview Type",
      render: (item: Interview) => (
        <div className="font-medium text-gray-800">{item.interviewType}</div>
      ),
    },
    {
      header: "Status",
      render: (item: Interview) => (
        <StatusBadge status={item.interviewStatus} />
      ),
    },
    {
      header: "Meeting",
      render: (item: Interview) =>
        item.meetingLink ? (
          <a
            href={item.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Join
          </a>
        ) : (
          "-"
        ),
    },
    {
      header: "Time",
      render: (item: Interview) => (
        <div className="font-medium text-gray-800">
          {new Date(item.scheduledAt).toLocaleString("id-ID", {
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
      header: "Action",
      render: (item: Interview) =>
        item.interviewStatus === "SCHEDULED" ? (
          <button
            onClick={() => {
              setSelectedInterviewId(item.interviewId);
              setShowRequestReschedule(true);
            }}
            className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 rounded-md hover:bg-green-100 transition-colors"
          >
            Request Reschedule
          </button>
        ) : (
          <span className="text-sm text-gray-400">No actions</span>
        ),
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg text-gray-900 font-semibold mb-4">
          Interviews
        </h3>
      </div>

      <Table
        data={paginatedData}
        columns={columns}
        keyExtractor={(item) => item.interviewId}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      <ConfirmDialog
        open={showRequestReschedule}
        title="Request Reschedule"
        description="Are you sure you want to request reschedule for this interview?"
        confirmText={loading ? "Sending..." : "Yes, Request"}
        onCancel={() => setShowRequestReschedule(false)}
        onConfirm={handleRescheduleRequest}
      />
    </div>
  );
}
