import type { Metadata } from "next";

import { AdventureFilter } from "@/components/AdventureFilter";
import { PageHero } from "@/components/PageHero";
import { getAdventures } from "@/lib/content";

export const metadata: Metadata = {
  title: "Adventures",
  description:
    "Hiking, camping, cycling tours, wildlife safaris, team building and road trips across Kenya, with prices, durations and what each trip includes.",
};

export default async function AdventuresPage() {
  const adventures = await getAdventures();

  return (
    <>
      <PageHero title="Our" accent="Adventures" image="adventure-hiking"
                crumb={[{ href: "/adventures", label: "Adventures" }]}
                intro="Six ways to see Kenya, from a Saturday on the Ngong Hills ridge to three days on Mount Kenya. Filter by what you feel like doing and what you want to spend." />
      <section className="py-14 lg:py-20">
        <div className="container-page">
          <AdventureFilter adventures={adventures} />
        </div>
      </section>
    </>
  );
}

