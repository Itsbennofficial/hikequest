"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { createClient } from "@/lib/supabase/client";

const LINKS = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/inquiries", label: "Enquiries" },
  { href: "/admin/adventures", label: "Adventures" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/settings", label: "Site settings" },
];

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const active = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  async function signOut() {
    await createClient().auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <>
      <div className="flex items-center justify-between bg-forest px-5 py-4 lg:hidden">
        <Link href="/admin" className="flex items-center gap-2">
          <Image src="/brand/logo.png" alt="" width={36} height={36} className="h-9 w-9" />
          <span className="font-display text-sm uppercase text-white">Admin</span>
        </Link>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/20 text-white">
          <span className="sr-only">Toggle admin menu</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor"
               strokeWidth={2.2} strokeLinecap="round" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>

      <nav aria-label="Admin"
           className={`bg-forest text-white/80 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 ${
             open ? "block" : "hidden lg:block"
           }`}>
        <div className="hidden items-center gap-3 px-6 py-6 lg:flex">
          <Image src="/brand/logo.png" alt="" width={44} height={44} className="h-11 w-11" />
          <span className="font-display text-base uppercase leading-tight text-white">
            HikeQuest
            <span className="block font-sans text-[10px] tracking-[0.18em] text-lime">ADMIN</span>
          </span>
        </div>

        <ul className="space-y-1 px-3 pb-4 lg:px-4">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)}
                    className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${
                      active(l.href, l.exact)
                        ? "bg-lime text-forest"
                        : "hover:bg-white/10 hover:text-white"
                    }`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="border-t border-white/10 px-5 py-5 lg:absolute lg:bottom-0 lg:w-64">
          <p className="truncate text-xs text-white/50">{email}</p>
          <div className="mt-3 flex gap-2">
            <Link href="/" className="flex-1 rounded-lg border border-white/20 px-3 py-2.5 text-center text-[11px] font-bold uppercase tracking-wide">
              View site
            </Link>
            <button type="button" onClick={signOut}
                    className="flex-1 rounded-lg bg-white/10 px-3 py-2.5 text-[11px] font-bold uppercase tracking-wide transition hover:bg-white/20">
              Sign out
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
