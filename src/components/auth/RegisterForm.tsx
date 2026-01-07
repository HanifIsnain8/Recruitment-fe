"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // UI only (dummy delay)
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="w-full">
      {/* Mobile Logo */}
      <div className="lg:hidden mb-8 text-center">
        <div className="flex justify-center">
          <img src="/assets/logo.png" alt="logo" className="w-28" />
        </div>
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Daftar</h1>
        <p className="text-gray-600">
          Masukan informasi yang benar untuk mendaftar.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          type="text"
          placeholder="Nama Lengkap"
          required
          className="h-12"
        />

        <Input
          type="email"
          placeholder="Email Address"
          required
          className="h-12"
        />

        <Input
          type="password"
          placeholder="Password"
          required
          className="h-12"
        />

        <Input
          type="password"
          placeholder="Konfirmasi Password"
          required
          className="h-12"
        />

        <Button
          type="submit"
          isLoading={isLoading}
          className="w-full h-12 text-base"
        >
          {isLoading ? "Mendaftar..." : "Daftar"}
        </Button>
      </form>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-gray-600">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="text-blue-600 hover:text-blue-500 font-medium transition-colors"
          >
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
