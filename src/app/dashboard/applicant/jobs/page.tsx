"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  UsersIcon,
  ClockIcon,
  BriefcaseIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import { getJobApplied } from "@/services/jobServices";
import { Job } from "@/types/job";
import {
  EXPERIENCE_LABEL,
  JOB_TYPE_LABEL,
  SALARY_TYPE_LABEL,
} from "@/lib/mappers/job";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function UserJobsPage() {
  const [activeTab, setActiveTab] = useState("Jobs");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true);
        const data = await getJobApplied();
        setJobs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  const dataToRender =
    activeTab === "Jobs"
      ? jobs
      : jobs.filter((job) => (job.applications?.length ?? 0) > 0);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Action */}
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

        {/* Job Cards */}
        {loading ? (
          <LoadingSpinner size="xl" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dataToRender.map((job) => {
              const statusApplication = job.applications?.[0]?.status;
              const applicationId = job.applications?.[0]?.applicationId;

              return (
                <Link
                  key={job.jobId}
                  href={
                    applicationId
                      ? `/dashboard/applicant/jobs/${job.jobId}?applicationId=${applicationId}`
                      : `/dashboard/applicant/jobs/${job.jobId}`
                  }
                  className="block"
                >
                  <div className="relative bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition h-full flex flex-col justify-between">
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

                        {statusApplication && (
                          <span className="text-xs ml-2 px-4 py-1 rounded bg-green-700 text-white">
                            {statusApplication}
                          </span>
                        )}
                      </div>
                    </div>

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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
