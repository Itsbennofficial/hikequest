import Link from "next/link";

import { StatusSelect } from "@/components/admin/StatusSelect";
import { listBookings } from "@/lib/admin-data";
import { formatDate } from "@/lib/format";
import { setBookingStatus } from "../actions";

export const dynamic = "force-dynamic";

const FILTERS = ["new", "confirmed", "completed", "cancelled", "all"];

export default async function AdminBookingsPage(props: PageProps<"/admin/bookings">) {
  const params = await props.searchParams;
  const status = typeof params.status === "string" ? params.status : "new";
  const bookings = await listBookings(status);

  return (
    <>
      <h1 className="font-display text-2xl uppercase text-forest">Bookings</h1>
      <p className="mt-2 text-sm text-muted">
        Every request from the website. Change a status once you have spoken to the customer.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f} href={`/admin/bookings?status=${f}`}
                className={`rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition ${
                  status === f ? "bg-green-700 text-white" : "border border-line bg-white text-forest"
                }`}>
            {f}
          </Link>
        ))}
      </div>

      {bookings.length ? (
        <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[900px] border-collapse text-sm">
            <thead className="bg-sand text-left">
              <tr>
                {["Received", "Name", "Contact", "Trip", "People", "Preferred date", "Notes", "Status"].map((h) => (
                  <th key={h} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-forest">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line align-top">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-3 text-xs text-muted">{formatDate(b.created_at)}</td>
                  <td className="px-4 py-3 font-semibold text-forest">{b.full_name}</td>
                  <td className="px-4 py-3 text-xs">
                    <a href={`tel:${b.phone}`} className="block text-green-600 underline">{b.phone}</a>
                    {b.email && <a href={`mailto:${b.email}`} className="block text-muted">{b.email}</a>}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {b.adventure_slug ?? b.event_slug ?? "—"}
                  </td>
                  <td className="px-4 py-3">{b.participants}</td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {b.preferred_date ? formatDate(b.preferred_date) : "—"}
                  </td>
                  <td className="max-w-[240px] px-4 py-3 text-xs text-muted">{b.notes ?? "—"}</td>
                  <td className="px-4 py-3">
                    <StatusSelect id={b.id} value={b.status}
                                  options={["new", "confirmed", "completed", "cancelled"]}
                                  action={setBookingStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-6 rounded-xl border border-dashed border-line bg-white p-10 text-center text-sm text-muted">
          No bookings with that status.
        </p>
      )}
    </>
  );
}
