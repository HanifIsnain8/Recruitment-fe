"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  UsersIcon,
  ClockIcon,
  BriefcaseIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { getAllJobs } from "@/services/jobServices";
import { Job } from "@/types/job";
import {
  EXPERIENCE_LABEL,
  JOB_TYPE_LABEL,
  SALARY_TYPE_LABEL,
} from "@/lib/mappers/job";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await getAllJobs();
        setJobs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Action */}
        <div className="flex gap-2 mb-6 shadow-sm p-3 rounded-lg border border-gray-200">
          <div className="flex-grow">
            <h2 className="text-lg px-6 py-2 rounded-lg font-bold bg-white transition text-gray-800">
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
          <p className="text-gray-500">Loading jobs...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <Link
                key={job.jobId}
                href={`/dashboard/admin/jobs/${job.jobId}`}
                className="block"
              >
                <div className="relative bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition h-full flex flex-col justify-between">
                  {/* Header */}
                  <div className="flex flex-col items-start mb-2 border-b border-gray-200 pb-4">
                    <span
                      className={`absolute top-4 right-4 px-3 py-1 text-xs font-semibold rounded-full
                        ${
                          job.status === "Open"
                            ? "bg-green-100 text-green-800"
                            : job.status === "Closed"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                    >
                      {job.status}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {job.title}
                    </h3>

                    <p className="text-sm text-gray-400 mb-2">
                      Posted date:{" "}
                      {new Date(job.startDate).toLocaleString("id-ID", {
                        timeZone: "Asia/Jakarta",
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      WIB
                    </p>

                    <div className="flex items-center gap-2 text-green-700">
                      <UsersIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">
                          {job.totalApplicants ?? 0} Candidates
                        </span>
                    </div>
                  </div>

                  {/* Job Info */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex gap-2">
                      <ChartBarIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">
                        {EXPERIENCE_LABEL[job.experienceLevel] ??
                          job.experienceLevel}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <ClockIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">
                        {JOB_TYPE_LABEL[job.jobType] ?? job.jobType}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <CurrencyDollarIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">
                        {SALARY_TYPE_LABEL[job.salaryType] ?? job.salaryType}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <BriefcaseIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">
                        {job.department.departmentName}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
