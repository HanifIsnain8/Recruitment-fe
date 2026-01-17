"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllJobs } from "@/services/jobServices";
import { Job } from "@/types/job";
import { Pagination } from "@/components/ui/Pagination";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { JobCard } from "@/components/jobs/JobCard";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const ITEMS_PER_PAGE = 9;
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true);
        const data = await getAllJobs();
        setJobs(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  const totalPages = Math.ceil(jobs.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedJobs = jobs.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">

        <div className="flex gap-2 mb-6 shadow-sm p-3 rounded-lg border border-gray-200">
          <div className="flex-grow">
            <h2 className="text-lg px-6 py-2 rounded-lg font-bold bg-white text-gray-800">
              Job List
            </h2>
          </div>

          <Link
            href="/dashboard/admin/jobs/create"
            className="px-6 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Add Job
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner size="xl" />
        ) : (
          <>
            {paginatedJobs.length === 0 ? (
              <div className="text-center text-gray-500 py-12">
                No jobs found
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedJobs.map((job) => (
                  <JobCard
                    key={job.jobId}
                    job={job}
                    href={`/dashboard/admin/jobs/${job.jobId}`}
                    showApplicationStatus={false}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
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
