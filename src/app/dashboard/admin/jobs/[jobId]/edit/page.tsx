"use client";
import { useEffect, useRef, useState } from "react";
import { getDepartments } from "@/services/departmentServices";
import { getJobById, updateJob } from "@/services/jobServices";
import { useParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import "react-quill-new/dist/quill.snow.css";
import { SelectField } from "@/components/ui/SelectField";
import { mapToOptions } from "@/utils/selectOptions";
import {
  EXPERIENCE_LABEL,
  JOB_TYPE_LABEL,
  SALARY_TYPE_LABEL,
} from "@/lib/mappers/job";
import { QuillField } from "@/components/ui/QuillField";
import { TagInput } from "@/components/ui/TagInput";

export default function EditJobPage() {
  const router = useRouter();
  const { jobId } = useParams();

  const [departments, setDepartments] = useState<any[]>([]);
  const [positions, setPositions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    responsibilities: "",
    benefits: "",
    endDate: "",
    jobType: "",
    salaryType: "",
    experienceLevel: "",
    skills: [] as string[],
    benefitsList: [] as string[],
    departmentId: "",
    positionId: "",
  });

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchData = async () => {
      const [deptRes, jobRes] = await Promise.all([
        getDepartments(),
        getJobById(jobId as string),
      ]);

      setDepartments(deptRes);

      const dept = deptRes.find(
        (d: any) => d.departmentId === jobRes.department.departmentId
      );
      setPositions(dept?.positions || []);

      setForm({
        title: jobRes.title ?? "",
        description: jobRes.description ?? "",
        responsibilities: jobRes.responsibilities ?? "",
        benefits: jobRes.benefits ?? "",
        endDate: jobRes.endDate?.slice(0, 16) ?? "",
        jobType: jobRes.jobType ?? "",
        salaryType: jobRes.salaryType ?? "",
        experienceLevel: jobRes.experienceLevel ?? "",
        skills: jobRes.skills ?? [],
        benefitsList: jobRes.benefitsList ?? [],
        departmentId: jobRes.department.departmentId,
        positionId: jobRes.position.positionId,
      });

      setLoading(false);
    };

    fetchData();
  }, [jobId]);

  const handleDepartmentChange = (id: string) => {
    const dept = departments.find((d) => d.departmentId === id);
    setPositions(dept?.positions || []);
    setForm({ ...form, departmentId: id, positionId: "" });
  };

  const departmentOptions = departments.map((d) => ({
    value: d.departmentId,
    label: d.departmentName,
  }));

  const positionOptions = positions.map((p: any) => ({
    value: p.positionId,
    label: p.positionName,
  }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateJob(jobId as string, {
      ...form,
      endDate: new Date(form.endDate).toISOString(),
    });

    router.push("/dashboard/admin/jobs/" + jobId);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Update Job</h1>
            <p className="mt-2 text-sm text-gray-600">
              Update the details of this job posting
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Basic Information
              </h2>

              <div>
                <Input
                  type="text"
                  placeholder="Job Title"
                  className="w-full px-4 py-2.5"
                  label="Job Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SelectField
                  label="Department"
                  required
                  value={form.departmentId}
                  placeholder="Select Department"
                  options={departmentOptions}
                  onChange={(value) => handleDepartmentChange(value)}
                />

                <SelectField
                  label="Position"
                  required
                  value={form.positionId}
                  placeholder="Select Position"
                  options={positionOptions}
                  disabled={!form.departmentId}
                  onChange={(value) => setForm({ ...form, positionId: value })}
                />
              </div>

              <div>
                <Input
                  label="Scheduled At"
                  type="datetime-local"
                  value={form.endDate}
                  onChange={(e) =>
                    setForm({ ...form, endDate: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <SelectField
                  label="Job Type"
                  required
                  value={form.jobType}
                  placeholder="Select Job Type"
                  options={mapToOptions(JOB_TYPE_LABEL)}
                  onChange={(value) => setForm({ ...form, jobType: value })}
                />

                <SelectField
                  label="Salary Type"
                  required
                  value={form.salaryType}
                  placeholder="Select Salary Type"
                  options={mapToOptions(SALARY_TYPE_LABEL)}
                  onChange={(value) => setForm({ ...form, salaryType: value })}
                />

                <SelectField
                  label="Experience Level"
                  required
                  value={form.experienceLevel}
                  placeholder="Select Experience Level"
                  options={mapToOptions(EXPERIENCE_LABEL)}
                  onChange={(value) =>
                    setForm({ ...form, experienceLevel: value })
                  }
                />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Job Details
              </h2>

              <QuillField
                label="Job Description"
                required
                value={form.description}
                onChange={(value) => setForm({ ...form, description: value })}
              />

              <QuillField
                label="Responsibilities"
                required
                value={form.responsibilities}
                onChange={(value) =>
                  setForm({ ...form, responsibilities: value })
                }
              />

              <QuillField
                label="Benefits"
                required
                value={form.benefits}
                onChange={(value) => setForm({ ...form, benefits: value })}
              />

              <TagInput
                label="Skills"
                required
                value={form.skills}
                onChange={(value) => setForm({ ...form, skills: value })}
              />

              <TagInput
                label="Benefits"
                required
                value={form.benefitsList}
                onChange={(value) => setForm({ ...form, benefitsList: value })}
              />
            </div>

            <div className="flex gap-3 pt-6 border-t">
              <button
                type="submit"
                className="flex-1 sm:flex-none px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition"
              >
                Update
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 sm:flex-none px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
