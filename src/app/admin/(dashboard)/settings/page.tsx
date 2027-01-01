import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSite } from "@/lib/content";
import { updateSettings } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const site = await getSite();

  return (
    <>
      <h1 className="font-display text-2xl uppercase text-forest">Site settings</h1>
      <p className="mt-2 text-sm text-muted">
        Contact details, social links and the four numbers in the hero stats bar. These appear on
        every page, so a change here updates the whole site.
      </p>
      <div className="mt-7 max-w-3xl">
        <SettingsForm site={site} action={updateSettings} />
      </div>
    </>
  );
}
