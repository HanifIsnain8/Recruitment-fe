"use client";

import Link from "next/link";
import {
  UsersIcon,
  ClockIcon,
  BriefcaseIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import { Job } from "@/types/job";
import {
  EXPERIENCE_LABEL,
  JOB_TYPE_LABEL,
  SALARY_TYPE_LABEL,
} from "@/lib/mappers/job";

interface JobCardProps {
  job: Job;
  href: string;
  showApplicationStatus?: boolean;
}

export function JobCard({
  job,
  href,
  showApplicationStatus = true,
}: JobCardProps) {
  const statusApplication = job.applications?.[0]?.status;

  return (
    <Link href={href} className="block h-full">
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

            {showApplicationStatus && statusApplication && (
              <span className="text-xs ml-2 px-4 py-1 rounded bg-green-700 text-white">
                {statusApplication}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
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
}
