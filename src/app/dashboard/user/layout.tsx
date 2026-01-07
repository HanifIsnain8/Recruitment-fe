import { DashboardLayout } from "@/components/layout/DashboardLayout";

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout role="user">
      {children}
    </DashboardLayout>
  );
}
