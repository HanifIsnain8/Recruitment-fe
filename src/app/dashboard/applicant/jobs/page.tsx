"use client";

import { useEffect, useState } from "react";
import { getJobApplied } from "@/services/jobServices";
import { Job } from "@/types/job";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Pagination } from "@/components/ui/Pagination";
import { JobCard } from "@/components/jobs/JobCard";

export default function UserJobsPage() {
  const [activeTab, setActiveTab] = useState<"Jobs" | "applied">("Jobs");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const ITEMS_PER_PAGE = 9;
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true);
        const data = await getJobApplied();
        setJobs(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [activeTab]);

  const dataToRender =
    activeTab === "Jobs"
      ? jobs
      : jobs.filter((job) => (job.applications?.length ?? 0) > 0);

  const totalPages = Math.ceil(dataToRender.length / ITEMS_PER_PAGE);

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedJobs = dataToRender.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">

        <div className="flex gap-2 mb-6 shadow-sm p-3 rounded-lg border border-gray-200">
          <button
            onClick={() => setActiveTab("Jobs")}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              activeTab === "Jobs"
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Jobs
          </button>

          <button
            onClick={() => setActiveTab("applied")}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              activeTab === "applied"
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Applied Job
          </button>
        </div>

        {loading ? (
          <LoadingSpinner size="xl" />
        ) : (
          <>
            {paginatedJobs.length === 0 ? (
              <div className="text-center text-gray-500 py-12">
                No Applied Jobs Found
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedJobs.map((job) => {
                  const applicationId = job.applications?.[0]?.applicationId;

                  const href = applicationId
                    ? `/dashboard/applicant/jobs/${job.jobId}?applicationId=${applicationId}`
                    : `/dashboard/applicant/jobs/${job.jobId}`;

                  return (
                    <JobCard
                      key={job.jobId}
                      job={job}
                      href={href}
                      showApplicationStatus={activeTab === "applied"}
                    />
                  );
                })}
              </div>
            )}

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
