"use client";

import { useEffect, useState, useMemo } from "react";
import {
  getInterviewsByJob,
  reviewInterview,
  completeInterview,
} from "@/services/interviewServices";
import { Interview } from "@/types/interview";
import RescheduleInterviewModal from "./RescheduleInterviewModal";
import ReviewInterviewModal from "./ReviewInterviewModal";
import ConfirmDialog from "../ui/ConfirmDialog";
import Table from "../ui/Table";
import StatusBadge from "../ui/StatusBadge";
import { Pagination } from "../ui/Pagination";

const PAGE_SIZE = 5;

export default function InterviewsTab({ jobId }: { jobId: string }) {
  const [selectedInterview, setSelectedInterview] = useState<any>(null);
  const [showReschedule, setShowReschedule] = useState(false);
  const [data, setData] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReview, setShowReview] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [showCompleteConfirm, setShowCompleteConfirm] = useState(false);
  const [completeLoading, setCompleteLoading] = useState(false);

  const [page, setPage] = useState(1);

  const fetchInterviews = async () => {
    setLoading(true);
    try {
      const res = await getInterviewsByJob(jobId);
      setData(res);
      setPage(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (jobId) fetchInterviews();
  }, [jobId]);

  const totalPages = Math.ceil(data.length / PAGE_SIZE);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return data.slice(start, start + PAGE_SIZE);
  }, [data, page]);

  const handleReviewInterview = async (notes: string) => {
    if (!selectedInterview) return;

    try {
      setReviewLoading(true);
      await reviewInterview(selectedInterview.interviewId, { notes });
      await fetchInterviews();
      setShowReview(false);
      setSelectedInterview(null);
    } catch (err) {
      console.error(err);
    } finally {
      setReviewLoading(false);
    }
  };

  const handleCompleteInterview = async () => {
    if (!selectedInterview) return;

    try {
      setCompleteLoading(true);
      await completeInterview(selectedInterview.interviewId);
      await fetchInterviews();
      setShowCompleteConfirm(false);
      setSelectedInterview(null);
    } catch (err) {
      console.error(err);
    } finally {
      setCompleteLoading(false);
    }
  };

  if (loading) {
    return <p className="text-gray-500">Loading interviews...</p>;
  }
  
  if (data.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
        <div className="text-center py-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No Interviews Scheduled
          </h3>
          <p className="text-gray-500">
            Interviews for this job have not been scheduled yet.
          </p>
        </div>
      </div>
    );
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
      header: "Name",
      render: (item: Interview) => (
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
      header: "Notes",
      render: (item: Interview) => (
        <div className="font-medium text-gray-800">{item.notes ?? "-"}</div>
      ),
    },
    {
      header: "Action",
      render: (item: Interview) =>
        [
          "SCHEDULED",
          "INTERVIEW",
          "COMPLETED",
          "RESCHEDULE_REQUESTED",
        ].includes(item.interviewStatus) ? (
          <div className="flex gap-2">
            <button
              onClick={() => {
                setSelectedInterview(item);
                setShowReview(true);
              }}
              className={`px-3 py-1 text-xs rounded text-white ${
                item.notes
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {item.notes ? "Edit Review" : "Review"}
            </button>

            {item.interviewStatus !== "COMPLETED" && (
              <button
                onClick={() => {
                  setSelectedInterview(item);
                  setShowReschedule(true);
                }}
                className="px-3 py-1 text-xs bg-yellow-600 text-white rounded"
              >
                Reschedule
              </button>
            )}

            {item.interviewStatus !== "COMPLETED" && (
              <button
                onClick={() => {
                  setSelectedInterview(item);
                  setShowCompleteConfirm(true);
                }}
                className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
              >
                Complete
              </button>
            )}
          </div>
        ) : (
          <span className="text-gray-400 text-sm">-</span>
        ),
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg text-gray-900 font-semibold mb-4">Interviews</h3>
      </div>

      <Table
        data={paginatedData}
        columns={columns}
        keyExtractor={(item) => item.interviewId}
      />

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      {selectedInterview && (
        <RescheduleInterviewModal
          open={showReschedule}
          interview={selectedInterview}
          onClose={() => setShowReschedule(false)}
          onSuccess={() => {
            fetchInterviews();
            setShowReschedule(false);
            setSelectedInterview(null);
          }}
        />
      )}

      {selectedInterview && (
        <ReviewInterviewModal
          open={showReview}
          loading={reviewLoading}
          initialNotes={selectedInterview?.notes}
          onClose={() => {
            setShowReview(false);
            setSelectedInterview(null);
          }}
          onConfirm={handleReviewInterview}
        />
      )}

      <ConfirmDialog
        open={showCompleteConfirm}
        title="Complete Interview"
        description="Are you sure you want to mark this interview as completed?"
        confirmText={completeLoading ? "Completing..." : "Yes, Complete"}
        onCancel={() => {
          setShowCompleteConfirm(false);
          setSelectedInterview(null);
        }}
        onConfirm={handleCompleteInterview}
      />
    </div>
  );
}
