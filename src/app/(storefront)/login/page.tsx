import { Suspense } from "react";
import { LoginForm } from "@/features/auth/components/LoginForm";

const LoginPage = () => {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
};

export default LoginPage;
