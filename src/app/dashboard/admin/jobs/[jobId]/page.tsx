"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getJobById, deleteJob } from "@/services/jobServices";
import {
  BriefcaseIcon,
  ClockIcon,
  CurrencyDollarIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import { JOB_TYPE_LABEL, EXPERIENCE_LABEL } from "@/lib/mappers/job";
import { Job } from "@/types/job";
import RichTextSection from "@/components/shared/RichTextSection";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import InterviewsTab from "@/components/jobs/InterviewsTab";
import OffersTab from "@/components/jobs/OffersTab";
import JobTabs from "@/components/jobs/JobTabs";
import ApplicationTab from "@/components/jobs/ApplicationTab";

export default function JobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [activeTab, setActiveTab] = useState<
    "Detail" | "Application" | "Interviews" | "Offers"
  >("Detail");

  useEffect(() => {
    if (!jobId) return;

    getJobById(jobId)
      .then(setJob)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [jobId]);

  if (loading) {
    return <p className="text-gray-500">Loading...</p>;
  }

  if (!job) {
    return <p className="text-red-500">Job not found</p>;
  }

  const handleDeleteJob = async () => {
    try {
      setDeleting(true);
      await deleteJob(jobId);
      router.push("/dashboard/admin/jobs");
    } catch (err) {
      console.error(err);
      alert("Failed to delete job");
    } finally {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div>
      <button
        onClick={() => router.push("/dashboard/admin/jobs")}
        className="mb-6 flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
      >
        <ArrowLeftIcon className="w-4 h-4" />
        Back
      </button>

      <div className="mt-10">
        <JobTabs active={activeTab} onChange={setActiveTab} />

        {activeTab === "Detail" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT CONTENT */}
            <div className="lg:col-span-2 bg-white p-8 rounded-lg hover:shadow-xl border border-gray-200">
              <div className="mb-8 ">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {job.title}
                </h1>
              </div>

              <RichTextSection title="Job Description" html={job.description} />

              <RichTextSection
                title="Responsibilities"
                html={job.responsibilities}
              />

              <RichTextSection
                title="Why You'll Love Working Here"
                html={job.benefits}
              />

              <Section title="Skills">
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Section>

              <Section title="Benefits">
                <div className="flex flex-wrap gap-2">
                  {job.benefitsList.map((benefit, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </Section>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-lg hover:shadow-xl border border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700">
                    Action
                  </span>
                  <div className="flex space-x-4">
                    <button
                      onClick={() =>
                        router.push(`/dashboard/admin/jobs/${jobId}/edit`)
                      }
                      className="px-6 py-2 text-sm font-medium rounded-lg transition bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="px-6 py-2 text-sm font-medium rounded-lg transition bg-red-600 hover:bg-red-700 text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg hover:shadow-xl border border-gray-200">
                <OverviewRow
                  icon={<BriefcaseIcon className="w-4 h-4" />}
                  label="Date posted"
                  value={new Date(job.startDate).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                />

                <OverviewRow
                  icon={<BriefcaseIcon className="w-4 h-4" />}
                  label="Expiration date"
                  value={new Date(job.endDate).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                />

                <OverviewRow
                  icon={<BriefcaseIcon className="w-4 h-4" />}
                  label="Employement Type"
                  value={JOB_TYPE_LABEL[job.jobType]}
                />

                <OverviewRow
                  icon={<CurrencyDollarIcon className="w-4 h-4" />}
                  label="Offered Salary"
                  value={job.salaryType}
                />

                <OverviewRow
                  icon={<CurrencyDollarIcon className="w-4 h-4" />}
                  label="Role"
                  value={job.department.departmentName}
                />
                <OverviewRow
                  icon={<CurrencyDollarIcon className="w-4 h-4" />}
                  label="Position"
                  value={job.position.positionName}
                />

                <OverviewRow
                  icon={<ClockIcon className="w-4 h-4" />}
                  label="Experience"
                  value={EXPERIENCE_LABEL[job.experienceLevel]}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "Application" && <ApplicationTab jobId={jobId} />}

        {activeTab === "Interviews" && <InterviewsTab jobId={jobId} />}

        {activeTab === "Offers" && <OffersTab jobId={jobId} />}
      </div>

      <ConfirmDialog
        open={showDeleteConfirm}
        title="Delete Job"
        description="Are you sure you want to delete this job? This action cannot be undone."
        confirmText={deleting ? "Deleting..." : "Yes, Delete"}
        danger
        onCancel={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteJob}
      />
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <h2 className="text-l font-semibold text-gray-900 mb-4">{title}</h2>
      {children}
    </div>
  );
}

function OverviewRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div className="text-gray-900">{icon}</div>
      <div>
        <p className="text-sm font-bold text-gray-400">{label}</p>
        <p className="text-sm font-bold text-gray-600">{value}</p>
      </div>
    </div>
  );
}
