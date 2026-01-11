"use client";

import { useEffect, useState } from "react";
import {
  getInterviewsByJob,
  reviewInterview,
  completeInterview,
} from "@/services/interviewServices";
import { Interview } from "@/types/interview";
import RescheduleInterviewModal from "./RescheduleInterviewModal";
import ReviewInterviewModal from "./ReviewInterviewModal";
import ConfirmDialog from "../ui/ConfirmDialog";

export default function InterviewsTab({ jobId }: { jobId: string }) {
  const [selectedInterview, setSelectedInterview] = useState<any>(null);
  const [showReschedule, setShowReschedule] = useState(false);
  const [data, setData] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReview, setShowReview] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [showCompleteConfirm, setShowCompleteConfirm] = useState(false);
  const [completeLoading, setCompleteLoading] = useState(false);

  const fetchInterviews = async () => {
    setLoading(true);
    try {
      const res = await getInterviewsByJob(jobId);
      setData(res);
    } finally {
      setLoading(false);
    }
  };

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

  useEffect(() => {
    if (jobId) fetchInterviews();
  }, [jobId]);

  if (loading) {
    return <p className="text-gray-500">Loading interviews...</p>;
  }

  if (data.length === 0) {
    return <p className="text-gray-500">No interviews scheduled.</p>;
  }

  return (
    <div className="bg-white p-6 rounded-lg border overflow-x-auto">
      <h3 className="text-lg text-gray-900 font-semibold mb-4">Interviews</h3>

      <table className="min-w-full border border-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <Th>No</Th>
            <Th>Name</Th>
            <Th>Interview Type</Th>
            <Th>Status</Th>
            <Th>Meeting</Th>
            <Th>Time</Th>
            <Th>Notes</Th>
            <Th>Action</Th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={item.interviewId} className="border-t">
              <Td>
                <div className="font-medium text-gray-800">{index + 1}</div>
              </Td>

              <Td>
                <div className="font-medium text-gray-800">
                  {item.application.user.profile.fullName}
                </div>
                <div className="text-xs text-gray-500">
                  {item.application.user.email}
                </div>
              </Td>

              <Td>
                <div className="font-medium text-gray-800">
                  {item.interviewType}
                </div>
              </Td>

              <Td>
                <StatusBadge status={item.interviewStatus} />
              </Td>

              <Td>
                {item.meetingLink ? (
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
                )}
              </Td>

              <Td>
                <div className="font-medium text-gray-800">
                  {new Date(item.scheduledAt).toLocaleString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </Td>

              <Td>
                <div className="font-medium text-gray-800">
                  {item.notes ?? "-"}
                </div>
              </Td>

              <Td>
                {["SCHEDULED", "INTERVIEW", "COMPLETED"].includes(
                  item.interviewStatus
                ) ? (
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
                )}
              </Td>
            </tr>
          ))}
        </tbody>
      </table>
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

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-2 text-left text-gray-600 font-semibold">
      {children}
    </th>
  );
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-2">{children}</td>;
}

function StatusBadge({ status }: { status: string }) {
  const colorMap: Record<string, string> = {
    SCHEDULED: "bg-blue-100 text-blue-700",
    COMPLETED: "bg-green-100 text-green-700",
    CANCELED: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${
        colorMap[status] ?? "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}
