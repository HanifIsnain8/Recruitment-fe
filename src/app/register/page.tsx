import { RegisterForm } from "@/components/auth/RegisterForm";
import { AuthLayout } from "@/components/layout/AuthLayout";

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Hallo Friend!"
      description="Welcome to CBN! Please enter your details to create an account."
    >
      <RegisterForm />
    </AuthLayout>
  );
}
