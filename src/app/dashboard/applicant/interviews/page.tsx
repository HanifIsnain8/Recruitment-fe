"use client";

import { useEffect, useState } from "react";
import { getInterviewsByUserId } from "@/services/interviewServices";
import { Interview } from "@/types/interview";
import StatusBadge from "@/components/ui/StatusBadge";
import Table from "@/components/ui/Table";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function UserInterviewsPage({}: {}) {
  const [data, setData] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchInterviews = async () => {
    setLoading(true);
    try {
      const res = await getInterviewsByUserId();
      setData(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  if (loading) {
    return;
    <LoadingSpinner size="xl" />;
  }

  if (data.length === 0) {
    return <p className="text-gray-500">No interviews scheduled.</p>;
  }

  const columns = [
    {
      header: "No",
      render: (_: Interview, index: number) => (
        <div className="font-medium text-gray-800">{index + 1}</div>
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
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg text-gray-900 font-semibold mb-4">Interviews</h3>
      </div>

      <Table
        data={data}
        columns={columns}
        keyExtractor={(item) => item.interviewId}
      />
    </div>
  );
}
