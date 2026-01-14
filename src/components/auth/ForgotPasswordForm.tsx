"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { forgotPassword } from "@/services/authService";
import { useSearchParams, useRouter } from "next/navigation";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await forgotPassword({ email });
      alert("Link reset password telah dikirim ke email Anda. Silahkan cek.");
      router.push("/login");
    } catch (error) {
      alert("Gagal mengirim link reset password. Silahkan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Forgot Password
        </h1>
        <p className="text-gray-600">
          Please enter your email to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Button type="submit" isLoading={isLoading} className="w-full">
          {isLoading ? "Sending" : "Send"}
        </Button>
      </form>

      <div className="mt-8 text-center">
        <Link href="/login" className="text-blue-600 text-sm">
          Back to login
        </Link>
      </div>
    </div>
  );
}
