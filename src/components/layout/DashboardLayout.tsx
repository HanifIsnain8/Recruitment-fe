import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "applicant" | "admin";
}

export function DashboardLayout({ children, role }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar role={role} />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <div className="flex-1 bg-white p-6 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
