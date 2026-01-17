"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { getJobById } from "@/services/jobServices";
import {
  BriefcaseIcon,
  ClockIcon,
  CurrencyDollarIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import { Eye } from "lucide-react";
import { JOB_TYPE_LABEL, EXPERIENCE_LABEL } from "@/lib/mappers/job";
import { Job } from "@/types/job";
import { Application } from "@/types/application";
import {
  applyJob,
  getApplicationById,
  updateApplication,
} from "@/services/applicationServices";
import ApplyJobModal from "@/components/jobs/ApplyJobModal";
import RichTextSection from "@/components/shared/RichTextSection";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import UpdateApplicationModal from "@/components/jobs/UpdateApplicationModal";

export default function JobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const searchParams = useSearchParams();
  const applicationId = searchParams.get("applicationId");
  const hasApplied = !!application;

  useEffect(() => {
    if (!jobId) return;

    const fetchData = async () => {
      try {
        const jobRes = await getJobById(jobId);
        setJob(jobRes);

        if (applicationId) {
          const appRes = await getApplicationById(applicationId);
          setApplication(appRes);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [jobId, applicationId]);

  const handleApplyJob = async (files: {
    motivation?: File;
    cv?: File;
    portfolio?: File;
  }) => {
    try {
      setLoading(true);
      const applied = await applyJob(jobId, files);
      setApplication(applied);
      setShowApplyModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateApplication = async (files: {
    motivation?: File;
    cv?: File;
    portfolio?: File;
  }) => {
    if (!application) return;

    try {
      setLoading(true);
      const updated = await updateApplication(application.applicationId, files);
      setApplication(updated);
      setShowUpdateModal(false);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner size="xl" />;
  }

  if (!job) {
    return <p className="text-red-500">Job not found</p>;
  }

  return (
    <div>
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
      >
        <ArrowLeftIcon className="w-4 h-4" />
        Detail Job
      </button>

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
            {!hasApplied ? (
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">
                  Action
                </span>
                <button
                  onClick={() => setShowApplyModal(true)}
                  disabled={job.status !== "Open"}
                  className={`px-6 py-2 text-sm font-medium rounded-lg transition
                ${
                  job.status === "Open"
                    ? "bg-cyan-500 text-white hover:bg-cyan-400 cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }
              `}
                >
                  Apply Position
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-semibold text-gray-700">
                    Action
                  </span>
                  <span
                    className={`font-medium rounded-full ${
                      application.status === "ACCEPTED"
                        ? "text-green-600 bg-green-100 px-3 py-1 rounded"
                        : application.status === "REJECTED"
                          ? "text-red-600 bg-red-100 px-3 py-1 rounded"
                          : "text-white bg-blue-600 px-3 py-1 rounded"
                    }`}
                  >
                    {application.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center">
                        <span className="text-white font-bold text-xs">
                          PDF
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">
                          Motivational Letter.pdf
                        </p>
                      </div>
                    </div>
                    <a
                      href={application.motivationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Eye className="w-5 h-5 text-gray-600" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center">
                        <span className="text-white font-bold text-xs">
                          PDF
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">CV.pdf</p>
                      </div>
                    </div>
                    <a
                      href={application.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Eye className="w-5 h-5 text-gray-600" />
                    </a>
                  </div>

                  {/* Portfolio */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center">
                        <span className="text-white font-bold text-xs">
                          PDF
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">Portfolio</p>
                      </div>
                    </div>

                    <a
                      href={application.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Eye className="w-5 h-5 text-gray-600" />
                    </a>
                  </div>

                  {application.status === "APPLIED" && (
                    <button
                      onClick={() => setShowUpdateModal(true)}
                      className="w-full mb-4 px-4 py-2 text-sm font-medium rounded-lg bg-yellow-500 text-white hover:bg-yellow-400 transition"
                    >
                      Update Application
                    </button>
                  )}
                </div>
              </div>
            )}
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

      <ApplyJobModal
        open={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        onSubmit={handleApplyJob}
      />

      <UpdateApplicationModal
        open={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        onSubmit={handleUpdateApplication}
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
