import type { Metadata } from "next";

import { supabaseConfigured } from "@/lib/env";

export const metadata: Metadata = { title: "Admin setup", robots: { index: false } };

const STEPS = [
  ["Create the project", "Already done: hikequest-prod, Frankfurt, automatic RLS on."],
  ["Copy the keys", "Settings → API gives the project URL, the anon/publishable key and the service role/secret key."],
  ["Write .env.local", "Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY at the project root."],
  ["Run the migration", "psql against the direct connection string, then supabase/migrations/0001_init.sql followed by supabase/seed.sql."],
  ["Create an admin user", "Add a user in Authentication → Users, then insert their id into the admins table."],
];

export default function AdminSetupPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">HikeQuest admin</p>
      <h1 className="mt-2 font-display text-3xl uppercase text-forest">Not connected yet</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        The dashboard needs Supabase credentials before it can do anything. The public site runs
        without them, on bundled content, which is why it is up already.
      </p>

      <ol className="mt-8 space-y-5">
        {STEPS.map(([title, body], i) => (
          <li key={title} className="flex gap-4 rounded-xl border border-line bg-white p-5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green-600 font-display text-sm text-white">
              {i + 1}
            </span>
            <span>
              <span className="block text-sm font-semibold text-forest">{title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{body}</span>
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-8 rounded-lg bg-sand p-4 text-sm text-muted">
        Current status:{" "}
        <span className={supabaseConfigured ? "font-semibold text-green-600" : "font-semibold text-forest"}>
          {supabaseConfigured ? "Supabase configured" : "no Supabase keys found"}
        </span>
        . Full instructions are in <code className="font-mono text-xs">docs/SETUP.md</code>.
      </p>
    </div>
  );
}
