import { Navbar } from "@/shared/components/layout/Navbar";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { EmailVerificationBanner } from "@/features/auth/components/EmailVerificationBanner";

const StorefrontLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <EmailVerificationBanner />
      <CartDrawer />
      <main className="flex-1 container mx-auto">{children}</main>
      <footer className="border-t py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Educational Worksheets. All rights
        reserved.
      </footer>
    </div>
  );
};

export default StorefrontLayout;
