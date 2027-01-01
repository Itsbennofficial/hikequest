import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { LoginForm } from "@/components/admin/LoginForm";
import { FormSkeleton } from "@/components/skeletons/blocks";
import { supabaseConfigured } from "@/lib/env";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-forest px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center">
          <Image src="/brand/logo.png" alt="" width={72} height={72} className="h-18 w-18" />
          <h1 className="mt-4 font-display text-2xl uppercase text-white">HikeQuest admin</h1>
          <p className="mt-1 text-xs text-white/60">Sign in to manage the site</p>
        </div>

        {supabaseConfigured ? (
          <Suspense fallback={<FormSkeleton fields={2} className="mt-8 rounded-xl bg-white p-6" />}>
            <LoginForm />
          </Suspense>
        ) : (
          <div className="mt-8 rounded-xl bg-white p-6 text-sm leading-relaxed text-muted">
            Supabase is not configured, so there is nothing to sign in to yet.{" "}
            <Link href="/admin/setup" className="font-semibold text-green-600 underline">
              See the setup steps
            </Link>.
          </div>
        )}

        <p className="mt-6 text-center text-xs text-white/50">
          <Link href="/" className="underline hover:text-lime">Back to the website</Link>
        </p>
      </div>
    </div>
  );
}
