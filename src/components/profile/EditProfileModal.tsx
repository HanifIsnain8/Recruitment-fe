"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { updateUser } from "@/services/userServices";
import { User } from "@/types/user";

interface Props {
  open: boolean;
  onClose: () => void;
  user: User;
  onUpdated: (user: User) => void;
}

export default function EditProfileModal({
  open,
  onClose,
  user,
  onUpdated,
}: Props) {
  const [form, setForm] = useState({
    username: "",
    fullName: "",
    address: "",
    phoneNumber: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && open) {
      setForm({
        username: user.username,
        fullName: user.profile.fullName,
        address: user.profile.address,
        phoneNumber: user.profile.phoneNumber,
      });
    }
  }, [user, open]);

  if (!open) return null;

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const updatedUser = await updateUser(user.userId, form);
      onUpdated(updatedUser);
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-xl p-6 space-y-6">
        <h2 className="text-lg font-semibold text-gray-900">Edit Profile</h2>

        <Input
          label="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <Input
          label="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <Input
          label="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="md:col-span-2"
        />
        <Input
          label="Phone Number"
          value={form.phoneNumber}
          inputMode="numeric"
          pattern="[0-9]*"
          onChange={(e) => {
            const onlyNumbers = e.target.value.replace(/\D/g, "");
            setForm({ ...form, phoneNumber: onlyNumbers });
          }}
        />

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
