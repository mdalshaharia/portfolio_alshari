// app/admin/login/page.jsx
import { Suspense } from "react";
import Link from "next/link";
import { Eyebrow } from "@/components/details/ui";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export const metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-24">
      <div className="w-full max-w-md">
        <Eyebrow>Admin</Eyebrow>
        <h1 className="font-display mt-3 text-[clamp(2.5rem,7vw,3.5rem)] leading-[0.95] tracking-[-0.04em]">
          Sign in
        </h1>
        <p className="mt-4 text-[14px] leading-relaxed text-[var(--brown-soft)]">
          Enter your admin key to manage projects. It is verified on the server and kept only for this
          session.
        </p>

        <Suspense fallback={null}>
          <AdminLoginForm />
        </Suspense>

        <p className="mt-8 text-[12px] text-[var(--brown-soft)]">
          <Link href="/" className="underline underline-offset-4 hover:text-[var(--brown)]">
            Back to the portfolio
          </Link>
        </p>
      </div>
    </main>
  );
}
