import { RegisterForm } from "@/components/auth/RegisterForm";
import { AuthLayout } from "@/components/layout/AuthLayout";

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Hallo Teman!"
      description="Buat akun baru untuk melanjutkan"
    >
      <RegisterForm />
    </AuthLayout>
  );
}
