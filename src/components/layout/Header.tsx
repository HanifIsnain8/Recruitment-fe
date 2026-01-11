"use client";

import { useEffect, useState } from "react";
import { getUser } from "@/lib/auth";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-8 py-2">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800"></h1>

        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
              HI
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-800">
                Hanif Isanin
              </span>
              <span className="text-xs text-gray-500">
                Hanifisnian8@gmail.com
              </span>
            </div>
        </div>
      </div>
    </header>
  );
}
