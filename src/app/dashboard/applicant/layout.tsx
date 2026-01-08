import { DashboardLayout } from "@/components/layout/DashboardLayout";

export default function ApplicantDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout role="applicant">
      {children}
    </DashboardLayout>
  );
}
