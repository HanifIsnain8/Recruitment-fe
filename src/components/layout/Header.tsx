"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    setFullName(localStorage.getItem("fullName") || "");
    setEmail(localStorage.getItem("email") || "");
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-2">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800"></h1>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
            {fullName ? fullName.charAt(0) : "U"}
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-800">
              {fullName || "-"}
            </span>
            <span className="text-xs text-gray-500">
              {email || "-"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
