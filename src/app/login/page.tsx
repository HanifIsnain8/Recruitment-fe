import { LoginForm } from "@/components/auth/LoginForm";
import { AuthLayout } from "@/components/layout/AuthLayout";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Hallo Teman!"
      description="Selamat datang kembali! Silakan masuk ke akun Anda."
    >
      <LoginForm />
    </AuthLayout>
  );
}
