import { Suspense } from "react";
import { VerifyEmailContent } from "@/features/auth/components/VerifyEmailContent";

const VerifyEmailPage = () => {
  return (
    <Suspense>
      <VerifyEmailContent />
    </Suspense>
  );
};

export default VerifyEmailPage;
