import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-forest px-6 text-center">
      <p className="font-display text-[clamp(4rem,18vw,9rem)] leading-none text-lime">404</p>
      <h1 className="mt-2 font-display text-2xl uppercase text-white sm:text-3xl">
        This trail does not exist
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
        The page you were looking for is not here. It may have moved, or the link may be wrong.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/"
              className="rounded-lg bg-gold px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-forest transition hover:bg-gold-dark">
          Back home
        </Link>
        <Link href="/adventures"
              className="rounded-lg border-2 border-white/60 px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:border-lime hover:text-lime">
          See our adventures
        </Link>
      </div>
    </div>
  );
}
