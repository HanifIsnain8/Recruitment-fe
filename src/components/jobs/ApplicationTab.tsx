"use client";

import { useEffect, useState, useMemo } from "react";
import {
  getApplicantsByJob,
  rejectApplication,
} from "@/services/applicationServices";
import { Application } from "@/types/application";
import RejectApplicationModal from "./RejectApplicationModal";
import CreateInterviewModal from "./CreateInterviewModal";
import CreateOfferModal from "./CreateOfferModal";
import Table from "../ui/Table";
import StatusBadge from "../ui/StatusBadge";
import { Pagination } from "../ui/Pagination";

const PAGE_SIZE = 5;

export default function ApplicationTab({ jobId }: { jobId: string }) {
  const [allData, setAllData] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);

  const [showReject, setShowReject] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState(false);

  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null);

  useEffect(() => {
    if (!jobId) return;

    setLoading(true);
    getApplicantsByJob(jobId)
      .then((res) => {
        setAllData(res);
        setPage(1);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [jobId]);

  const totalPages = Math.ceil(allData.length / PAGE_SIZE);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return allData.slice(start, start + PAGE_SIZE);
  }, [allData, page]);

  const handleRejectApplication = async (reason: string) => {
    if (!selectedId) return;

    try {
      setRejecting(true);
      await rejectApplication(selectedId, { reasonRejection: reason });

      setAllData((prev) =>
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
    return (
      <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-r-transparent mb-4" />
            <p className="text-gray-600 font-medium">
              Loading applications...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (allData.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
        <div className="text-center py-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No applications yet
          </h3>
          <p className="text-gray-500">
            Applications will appear here once candidates apply for this job.
          </p>
        </div>
      </div>
    );
  }

  const columns = [
    {
      header: "No",
      render: (_: Application, index: number) => (
        <div className="text-sm font-medium text-gray-500">
          {(page - 1) * PAGE_SIZE + index + 1}
        </div>
      ),
    },
    {
      header: "Applicant",
      render: (item: Application) => (
        <div>
          <div className="text-sm font-medium text-gray-900">
            {item.user.profile.fullName}
          </div>
          <div className="text-sm text-gray-500">
            {item.user.email}
          </div>
        </div>
      ),
    },
    {
      header: "Motivation Letter",
      render: (item: Application) =>
        item.motivationUrl ? (
          <FileLink url={item.motivationUrl} label="View Letter" />
        ) : (
          <span className="text-sm text-gray-400">Not provided</span>
        ),
    },
    {
      header: "CV",
      render: (item: Application) =>
        item.cvUrl ? (
          <FileLink url={item.cvUrl} label="View CV" />
        ) : (
          <span className="text-sm text-gray-400">Not provided</span>
        ),
    },
    {
      header: "Portfolio",
      render: (item: Application) =>
        item.portfolioUrl ? (
          <FileLink url={item.portfolioUrl} label="View Portfolio" />
        ) : (
          <span className="text-sm text-gray-400">Not provided</span>
        ),
    },
    {
      header: "Status",
      render: (item: Application) => (
        <StatusBadge status={item.status} />
      ),
    },
    {
      header: "Actions",
      render: (item: Application) =>
        ["APPLIED", "INTERVIEW"].includes(item.status) ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedApplication(item);
                setShowInterviewModal(true);
              }}
              className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
            >
              Interview
            </button>

            <button
              onClick={() => {
                setSelectedApplication(item);
                setShowOffer(true);
              }}
              className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 rounded-md hover:bg-green-100 transition-colors"
            >
              Offer
            </button>

            <button
              onClick={() => {
                setSelectedId(item.applicationId);
                setShowReject(true);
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
        <h3 className="text-lg font-semibold text-gray-900">
          Applications
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {allData.length} application(s) received
        </p>
      </div>

      <Table
        data={paginatedData}
        columns={columns}
        keyExtractor={(item) => item.applicationId}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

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
          onSuccess={() => {}}
        />
      )}

      {selectedApplication && (
        <CreateOfferModal
          open={showOffer}
          applicationId={selectedApplication.applicationId}
          onClose={() => {
            setShowOffer(false);
            setSelectedApplication(null);
          }}
          onSuccess={() => {
            getApplicantsByJob(jobId).then((res) => {
              setAllData(res);
              setPage(1);
            });
          }}
        />
      )}
    </div>
  );
}

function FileLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
    >
      {label}
    </a>
  );
}
