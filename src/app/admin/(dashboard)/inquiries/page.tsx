import Link from "next/link";

import { StatusSelect } from "@/components/admin/StatusSelect";
import { listInquiries } from "@/lib/admin-data";
import { formatDate } from "@/lib/format";
import { setInquiryStatus } from "../actions";

export const dynamic = "force-dynamic";

const FILTERS = ["new", "read", "replied", "all"];

export default async function AdminInquiriesPage(props: PageProps<"/admin/inquiries">) {
  const params = await props.searchParams;
  const status = typeof params.status === "string" ? params.status : "new";
  const inquiries = await listInquiries(status);

  return (
    <>
      <h1 className="font-display text-2xl uppercase text-forest">Enquiries</h1>
      <p className="mt-2 text-sm text-muted">Messages sent through the contact form.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f} href={`/admin/inquiries?status=${f}`}
                className={`rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition ${
                  status === f ? "bg-green-700 text-white" : "border border-line bg-white text-forest"
                }`}>
            {f}
          </Link>
        ))}
      </div>

      {inquiries.length ? (
        <ul className="mt-6 space-y-4">
          {inquiries.map((i) => (
            <li key={i.id} className="rounded-xl border border-line bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-forest">{i.name}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {formatDate(i.created_at)}
                    {i.subject ? ` · ${i.subject}` : ""}
                  </p>
                  <p className="mt-1 text-xs">
                    {i.phone && <a href={`tel:${i.phone}`} className="mr-3 text-green-600 underline">{i.phone}</a>}
                    {i.email && <a href={`mailto:${i.email}`} className="text-green-600 underline">{i.email}</a>}
                  </p>
                </div>
                <StatusSelect id={i.id} value={i.status} options={["new", "read", "replied"]}
                              action={setInquiryStatus} />
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-muted">{i.message}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-xl border border-dashed border-line bg-white p-10 text-center text-sm text-muted">
          No enquiries with that status.
        </p>
      )}
    </>
  );
}
