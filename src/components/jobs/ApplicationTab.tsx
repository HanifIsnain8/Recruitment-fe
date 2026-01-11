"use client";

import { useEffect, useState } from "react";
import {
  getApplicantsByJob,
  rejectApplication,
} from "@/services/applicationServices";
import { Application } from "@/types/application";
import ConfirmDialog from "../ui/ConfirmDialog";
import RejectApplicationModal from "./RejectApplicationModal";
import CreateInterviewModal from "./CreateInterviewModal";

export default function ApplicationTab({ jobId }: { jobId: string }) {
  const [data, setData] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReject, setShowReject] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState(false);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null);

  useEffect(() => {
    if (!jobId) return;

    getApplicantsByJob(jobId)
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [jobId]);

  const handleRejectApplication = async (reason: string) => {
    if (!selectedId) return;

    try {
      setRejecting(true);
      await rejectApplication(selectedId, { reasonRejection: reason });

      setData((prev) =>
        prev.map((item) =>
          item.applicationId === selectedId
            ? { ...item, status: "REJECTED" }
            : item
        )
      );

      setShowReject(false);
      setSelectedId(null);
    } catch (err) {
      console.error(err);
    } finally {
      setRejecting(false);
    }
  };

  if (loading) {
    return <p className="text-gray-500">Loading Application...</p>;
  }

  if (data.length === 0) {
    return <p className="text-gray-500">No Application yet.</p>;
  }

  return (
    <div className="bg-white p-6 rounded-lg border overflow-x-auto">
      <h3 className="text-lg text-gray-900 font-semibold mb-4">Application</h3>

      <table className="min-w-full border border-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <Th>No</Th>
            <Th>Name</Th>
            <Th>Motivation</Th>
            <Th>CV</Th>
            <Th>Portfolio</Th>
            <Th>Status</Th>
            <Th>Action</Th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={item.applicationId} className="border-t">
              <Td>
                <div className="text-gray-800">{index + 1}</div>
              </Td>

              <Td>
                <div className="font-medium text-gray-800">
                  {item.user.profile.fullName}
                </div>
                <div className="text-xs text-gray-500">{item.user.email}</div>
              </Td>

              <Td>
                {item.motivationUrl ? (
                  <FileLink url={item.motivationUrl} />
                ) : (
                  "-"
                )}
              </Td>

              <Td>{item.cvUrl ? <FileLink url={item.cvUrl} /> : "-"}</Td>

              <Td>
                {item.portfolioUrl ? <FileLink url={item.portfolioUrl} /> : "-"}
              </Td>

              <Td>
                <StatusBadge status={item.status} />
              </Td>

              <Td>
                {["APPLIED", "INTERVIEW"].includes(item.status) ? (
                  <div>
                    <button
                      onClick={() => {
                        setSelectedId(item.applicationId);
                        setShowReject(true);
                      }}
                      className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => {
                        setSelectedApplication(item);
                        setShowInterviewModal(true);
                      }}
                      className="ml-2 px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Interview
                    </button>
                    <button className="ml-2 px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700">
                      Offer
                    </button>
                  </div>
                ) : (
                  <span className="text-gray-400 text-sm">-</span>
                )}
              </Td>
            </tr>
          ))}
        </tbody>
      </table>

      <RejectApplicationModal
        open={showReject}
        loading={rejecting}
        onClose={() => {
          setShowReject(false);
          setSelectedId(null);
        }}
        onConfirm={handleRejectApplication}
      />
      {selectedApplication && (
        <CreateInterviewModal
          open={showInterviewModal}
          applicationId={selectedApplication.applicationId}
          onClose={() => setShowInterviewModal(false)}
          onSuccess={() => {
            // optional:
            // - refetch applications
            // - switch tab to "interviews"
          }}
        />
      )}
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

function FileLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      View
    </a>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colorMap: Record<string, string> = {
    APPLIED: "bg-gray-100 text-gray-700",
    ACCEPTED: "bg-green-100 text-green-700",
    REJECTED: "bg-red-100 text-red-700",
    INTERVIEW: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${
        colorMap[status] ?? "bg-gray-100"
      }`}
    >
      {status}
    </span>
  );
}
