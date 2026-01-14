import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { AuthLayout } from "@/components/layout/AuthLayout";

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      title="Hallo Friend!"
      description="Please enter your new password to reset your password."
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
}
