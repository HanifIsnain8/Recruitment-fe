import { LoginForm } from "@/components/auth/LoginForm";
import { AuthLayout } from "@/components/layout/AuthLayout";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Hallo friend!"
      description="Welcome back! Please enter your email and password to log in."
    >
      <LoginForm />
    </AuthLayout>
  );
}
