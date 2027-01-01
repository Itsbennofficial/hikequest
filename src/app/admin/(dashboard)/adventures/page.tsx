import { AdventureEditor } from "@/components/admin/AdventureEditor";
import { getAdventures } from "@/lib/content";
import { updateAdventure } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminAdventuresPage() {
  const adventures = await getAdventures();

  return (
    <>
      <h1 className="font-display text-2xl uppercase text-forest">Adventures</h1>
      <p className="mt-2 text-sm text-muted">
        Prices, durations and descriptions shown on the website. Changes go live immediately.
      </p>

      <div className="mt-7 space-y-4">
        {adventures.map((a) => (
          <AdventureEditor key={a.slug} adventure={a} action={updateAdventure} />
        ))}
      </div>
    </>
  );
}
