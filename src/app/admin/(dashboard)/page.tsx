import Link from "next/link";

import { dashboardCounts, listBookings, listInquiries } from "@/lib/admin-data";
import { formatDate, priceLabel } from "@/lib/format";
import { getUpcomingEvents } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [counts, bookings, inquiries, events] = await Promise.all([
    dashboardCounts(),
    listBookings("new"),
    listInquiries("new"),
    getUpcomingEvents(),
  ]);

  const tiles = [
    { label: "New bookings", value: counts.newBookings, href: "/admin/bookings" },
    { label: "Unread enquiries", value: counts.newInquiries, href: "/admin/inquiries" },
    { label: "Bookings all time", value: counts.totalBookings, href: "/admin/bookings?status=all" },
    { label: "Upcoming events", value: counts.events, href: "/admin/events" },
  ];

  const nextEvent = events[0];

  return (
    <>
      <h1 className="font-display text-2xl uppercase text-forest">Dashboard</h1>
      <p className="mt-2 text-sm text-muted">What needs your attention today.</p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href}
                className="rounded-xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-green-600 hover:shadow-card">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">{t.label}</p>
            <p className="mt-2 font-display text-3xl text-forest">{t.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-line bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base uppercase text-forest">Latest bookings</h2>
            <Link href="/admin/bookings" className="text-xs font-semibold text-green-600 underline">
              See all
            </Link>
          </div>
          {bookings.length ? (
            <ul className="mt-4 divide-y divide-line">
              {bookings.slice(0, 6).map((b) => (
                <li key={b.id} className="flex items-start justify-between gap-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-forest">{b.full_name}</p>
                    <p className="text-xs text-muted">
                      {b.adventure_slug ?? b.event_slug ?? "General"} · {b.participants}{" "}
                      {b.participants === 1 ? "person" : "people"}
                    </p>
                  </div>
                  <p className="shrink-0 text-xs text-muted">{formatDate(b.created_at)}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">No new bookings.</p>
          )}
        </section>

        <section className="rounded-xl border border-line bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base uppercase text-forest">Unread enquiries</h2>
            <Link href="/admin/inquiries" className="text-xs font-semibold text-green-600 underline">
              See all
            </Link>
          </div>
          {inquiries.length ? (
            <ul className="mt-4 divide-y divide-line">
              {inquiries.slice(0, 6).map((i) => (
                <li key={i.id} className="py-3">
                  <p className="text-sm font-semibold text-forest">{i.name}</p>
                  <p className="line-clamp-2 text-xs text-muted">{i.message}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">Nothing unread.</p>
          )}
        </section>
      </div>

      {nextEvent && (
        <section className="mt-6 rounded-xl border-2 border-green-600 bg-white p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">Next event</p>
          <h2 className="mt-1 font-display text-lg uppercase text-forest">{nextEvent.title}</h2>
          <p className="mt-1 text-sm text-muted">
            {formatDate(nextEvent.startsAt)} · {nextEvent.distanceKm} km ·{" "}
            {nextEvent.feeLabel} {priceLabel(nextEvent.feeKsh)}
          </p>
        </section>
      )}
    </>
  );
}
