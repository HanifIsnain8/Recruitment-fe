"use client";

import Link from "next/link";
import { ArrowLeftOnRectangleIcon } from "@heroicons/react/24/outline";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/lib/auth";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useState } from "react";

interface SidebarProps {
  role: "applicant" | "admin";
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const menu = {
    applicant: [
      { label: "Jobs", href: "/dashboard/applicant/jobs" },
      { label: "Interviews", href: "/dashboard/applicant/interviews" },
      { label: "Offers", href: "/dashboard/applicant/offers" },
      { label: "Profile", href: "/dashboard/applicant/profile" },
    ],
    admin: [
      { label: "Dashboard", href: "/dashboard/admin" },
      { label: "Jobs", href: "/dashboard/admin/jobs" },
      { label: "List of Applicants", href: "/dashboard/admin/applicant" },
      { label: "Profile", href: "/dashboard/admin/profile" },
    ],
  };
  
  const isMenuActive = (href: string) => {
    if (pathname === href) return true;

    if (href === "/dashboard/admin") return false;

    return pathname.startsWith(href + "/");
  };

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      
      <div className="p-6 border-b border-gray-200 flex items-center justify-center">
        <div className="flex flex-col w-20 items-center space-y-2">
          <img src="/assets/logo2.png" alt="cbn logo" />
          <h1 className="text-sm text-gray-500">RecruitmentJobs</h1>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 overflow-y-auto">
        {menu[role].map((item) => {
          const isActive = isMenuActive(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors
                ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }
              `}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center gap-3 px-4 py-3 w-full text-gray-700 hover:bg-red-600 hover:text-white rounded-lg transition-colors"
        >
          <ArrowLeftOnRectangleIcon className="w-5 h-5" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>

      <ConfirmDialog
        open={showLogoutConfirm}
        title="LogOut"
        description="Are you sure want to logout?"
        confirmText="Logout"
        danger
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </aside>
  );
}
