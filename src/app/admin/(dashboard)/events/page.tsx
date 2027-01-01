import { EventEditor } from "@/components/admin/EventEditor";
import { getEvents } from "@/lib/content";
import { updateEvent } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const events = await getEvents();

  return (
    <>
      <h1 className="font-display text-2xl uppercase text-forest">Events</h1>
      <p className="mt-2 text-sm text-muted">
        Dates, routes and fees. The home page countdown always shows the next event whose date is
        still in the future, so a passed date drops off by itself.
      </p>

      <div className="mt-7 space-y-4">
        {events.map((e) => <EventEditor key={e.slug} event={e} action={updateEvent} />)}
      </div>
    </>
  );
}
