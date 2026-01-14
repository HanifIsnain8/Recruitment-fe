"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { register } from "@/services/authService";
import { useRouter } from "next/navigation";

export function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    address: "",
    phoneNumber: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phoneNumber" && !/^\d*$/.test(value)) return;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Password dan konfirmasi password tidak sama");
      return;
    }

    setIsLoading(true);
    try {
      await register({
        username: form.username,
        email: form.email,
        password: form.password,
        fullName: form.fullName,
        address: form.address,
        phoneNumber: form.phoneNumber,
      });
      alert("Registrasi berhasil. Please cek email Anda untuk verifikasi.");
      router.push("/login");
    } catch (error) {
      alert("Registrasi gagal");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Daftar</h1>
        <p className="text-gray-600">
          Masukan informasi yang benar untuk mendaftar.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          className="h-12"
        />

        <Input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
          className="h-12"
        />

        {/* Password */}
        <div className="relative">
          <Input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="h-12 pr-16"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="relative">
          <Input
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Konfirmasi Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="h-12 pr-16"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500"
          >
            {showConfirmPassword ? "Hide" : "Show"}
          </button>
        </div>

        <Input
          name="fullName"
          placeholder="Nama Lengkap"
          value={form.fullName}
          onChange={handleChange}
          required
          className="h-12"
        />

        <Input
          name="address"
          placeholder="Alamat"
          value={form.address}
          onChange={handleChange}
          required
          className="h-12"
        />

        <Input
          name="phoneNumber"
          placeholder="Nomor Telepon"
          value={form.phoneNumber}
          onChange={handleChange}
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

      <div className="mt-8 text-center">
        <p className="text-gray-600">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="text-blue-600 hover:text-blue-500 font-medium"
          >
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
