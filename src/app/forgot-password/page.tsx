
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { AuthLayout } from "@/components/layout/AuthLayout";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Hallo Friend!"
      description="Welcome back! Please enter your email to reset your password."
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
