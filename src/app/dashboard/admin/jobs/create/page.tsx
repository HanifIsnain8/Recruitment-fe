"use client";
import { useEffect, useState } from "react";
import { getDepartments } from "@/services/departmentServices";
import { createJob } from "@/services/jobServices";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
});

export default function CreateJobPage() {
  const router = useRouter();
  const [departments, setDepartments] = useState<any[]>([]);
  const [positions, setPositions] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    responsibilities: "",
    benefits: "",
    endDate: "",
    jobType: "FULLTIME",
    salaryType: "NEGOTIABLE",
    experienceLevel: "ONE_TO_THREE_YEARS",
    skills: "",
    benefitsList: "",
    departmentId: "",
    positionId: "",
  });

  useEffect(() => {
    getDepartments().then(setDepartments);
  }, []);

  const handleDepartmentChange = (id: string) => {
    const dept = departments.find((d) => d.departmentId === id);
    setPositions(dept?.positions || []);
    setForm({ ...form, departmentId: id, positionId: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createJob({
      ...form,
      skills: form.skills.split("\n"),
      benefitsList: form.benefitsList.split("\n"),
      endDate: new Date(form.endDate).toISOString(),
    });
    router.push("/dashboard/admin/jobs");
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Add New Job</h1>
            <p className="mt-2 text-sm text-gray-600">
              Fill in the details to create a new job posting
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information Section */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Basic Information
              </h2>

              <div>
                <Input
                  type="text"
                  placeholder="Job Title"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  label="Job Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Description <span className="text-red-500">*</span>
                </label>
                <div className="bg-white rounded-lg border text-black border-gray-300 overflow-hidden quill-height">
                  <ReactQuill
                    theme="snow"
                    value={form.description}
                    onChange={(value) =>
                      setForm({ ...form, description: value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Application Deadline <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  onChange={(e) =>
                    setForm({ ...form, endDate: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Department & Position Section */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Department & Position
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                    value={form.departmentId}
                    onChange={(e) => handleDepartmentChange(e.target.value)}
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map((d) => (
                      <option key={d.departmentId} value={d.departmentId}>
                        {d.departmentName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Position <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                    value={form.positionId}
                    onChange={(e) =>
                      setForm({ ...form, positionId: e.target.value })
                    }
                    disabled={!form.departmentId}
                    required
                  >
                    <option value="">Select Position</option>
                    {positions.map((p: any) => (
                      <option key={p.positionId} value={p.positionId}>
                        {p.positionName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Job Details Section */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Job Details
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Responsibilities <span className="text-red-500">*</span>
                </label>

                <div className="bg-white rounded-lg border text-black border-gray-300 overflow-hidden quill-height">
                  <ReactQuill
                    theme="snow"
                    value={form.responsibilities}
                    onChange={(value) =>
                      setForm({ ...form, responsibilities: value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Benefits <span className="text-red-500">*</span>
                </label>

                <div className="bg-white rounded-lg border text-black border-gray-300 overflow-hidden quill-height">
                  <ReactQuill
                    theme="snow"
                    value={form.benefits}
                    onChange={(value) =>
                      setForm({ ...form, benefits: value })
                    }
                  />
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t">
              <button
                type="submit"
                className="flex-1 sm:flex-none px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition"
              >
                Create Job Posting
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
