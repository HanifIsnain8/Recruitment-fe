"use client";

import { useEffect, useState } from "react";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import ProfileCard from "@/components/profile/ProfileCard";
import ProfileSection from "@/components/profile/ProfileSection";
import { getUserById } from "@/services/userServices";
import { User } from "@/types/user";
import EditProfileModal from "../../../../components/profile/EditProfileModal";
import ChangePasswordModal from "@/components/profile/ChangePasswordModal";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [openEdit, setOpenEdit] = useState(false);
  const [openChangePassword, setOpenChangePassword] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userId = localStorage.getItem("userId");
        if (!userId) return;

        const data = await getUserById(userId);
        setUser(data);
      } catch (error) {
        console.error("Failed to fetch user", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">User not found</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-8xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Profile</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setOpenEdit(true)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <PencilSquareIcon className="h-4 w-4" />
            Edit
          </button>
          <button
            onClick={() => setOpenChangePassword(true)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <PencilSquareIcon className="h-4 w-4" />
            Change Passwordt
          </button>
        </div>
      </div>

      <ProfileCard user={user} />

      <ProfileSection
        title="Account Information"
        items={[
          ["Username", user.username],
          ["Email", user.email],
        ]}
      />

      <ProfileSection
        title="Personal Information"
        items={[
          ["Full Name", user.profile.fullName],
          ["Address", user.profile.address],
          ["Phone Number", user.profile.phoneNumber],
        ]}
      />

      {user.role === "ADMIN" && user.employee && (
        <ProfileSection
          title="Employment Information"
          items={[
            ["Join Date", user.employee.joinDate],
            ["Employment Type", user.employee.employmentType],
            ["Department", user.employee.department.departmentName],
            ["Position", user.employee.position.positionName],
          ]}
        />
      )}

      <EditProfileModal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        user={user}
        onUpdated={(updatedUser) =>
          setUser((prev) =>
            prev
              ? {
                  ...prev,
                  ...updatedUser,
                  employee: prev.employee,
                }
              : updatedUser
          )
        }
      />

      <ChangePasswordModal
        open={openChangePassword}
        onClose={() => setOpenChangePassword(false)}
      />
    </div>
  );
}
