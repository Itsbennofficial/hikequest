"use client";

import Image from "next/image";
import { useState } from "react";

import { imageAlt, imageSrc } from "@/lib/format";

/** Front and back views of a garment with a tap-friendly toggle.
 *
 *  Hover alone would not do: most of this client's traffic is on a phone, where
 *  there is no hover state to reveal the back of the shirt. */
export function MerchImage({
  front,
  back,
  name,
}: {
  front: string;
  back: string;
  name: string;
}) {
  const [showBack, setShowBack] = useState(false);
  const slug = showBack && back ? back : front;

  return (
    <div className="relative aspect-square bg-white">
      <Image src={imageSrc(slug, 800)} alt={imageAlt(slug, name)} fill
             sizes="(max-width: 640px) 100vw, 45vw" className="object-contain p-2" />

      {back && (
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
          {([["Front", false], ["Back", true]] as const).map(([label, isBack]) => (
            <button key={label} type="button" onClick={() => setShowBack(isBack)}
                    aria-pressed={showBack === isBack}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide transition ${
                      showBack === isBack
                        ? "bg-forest text-white"
                        : "bg-white/85 text-forest hover:bg-white"
                    }`}>
              {label}
              <span className="sr-only"> view of the {name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
