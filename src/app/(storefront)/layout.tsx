import { Navbar } from "@/shared/components/layout/Navbar";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { EmailVerificationBanner } from "@/features/auth/components/EmailVerificationBanner";

const StorefrontLayout = ({ children }: { children: React.ReactNode }) => {
  // overflow-x-clip (not hidden, which would break the sticky navbar) trims
  // full-bleed sections (w-screen) that are wider than the page by the
  // scrollbar's width.
  return (
    <div className="flex flex-col min-h-screen overflow-x-clip">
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
