"use client";

import { useEffect, useState, useMemo } from "react";
import { getAllUsers } from "@/services/userServices";
import { User } from "@/types/user";
import Table from "@/components/ui/Table";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Pagination } from "@/components/ui/Pagination";

const PAGE_SIZE = 5;

export default function UserListPage() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getAllUsers();
      setData(res);
      setPage(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const totalPages = Math.ceil(data.length / PAGE_SIZE);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return data.slice(start, start + PAGE_SIZE);
  }, [data, page]);

  if (loading) {
    return <LoadingSpinner size="xl" />;
  }

  if (data.length === 0) {
    return <p className="text-gray-500">No users found.</p>;
  }

  const columns = [
    {
      header: "No",
      render: (_: User, index: number) => (
        <span className="font-medium text-gray-800">
          {(page - 1) * PAGE_SIZE + index + 1}
        </span>
      ),
    },
    {
      header: "User",
      render: (item: User) => (
        <div>
          <div className="font-medium text-gray-800">
            {item.profile?.fullName ?? "-"}
          </div>
          <div className="text-xs text-gray-500">@{item.username}</div>
        </div>
      ),
    },
    {
      header: "Email",
      render: (item: User) => (
        <span className="text-gray-700">{item.email}</span>
      ),
    },
    {
      header: "Role",
      render: (item: User) => (
        <span className="px-2 py-1 text-xs font-medium rounded bg-gray-100 text-gray-700">
          {item.role}
        </span>
      ),
    },
    {
      header: "Address",
      render: (item: User) => (
        <span className="text-sm text-gray-700">
          {item.profile?.address ?? "-"}
        </span>
      ),
    },
    {
      header: "No. HP",
      render: (item: User) => (
        <span className="text-sm text-gray-700">
          {item.profile?.phoneNumber ?? "-"}
        </span>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">List of Applicants</h3>
      </div>

      <Table
        data={paginatedData}
        columns={columns}
        keyExtractor={(item) => item.userId}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
