import { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { Header } from "@/components/header/Header";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "applicant" | "admin";
}

export function DashboardLayout({ children, role }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#E5E5E5]">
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
