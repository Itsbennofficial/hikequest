export function SectionHeading({
  title,
  accent,
  intro,
  align = "center",
}: {
  title: string;
  accent?: string;
  intro?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <h2 className="section-heading font-display text-2xl uppercase text-forest sm:text-3xl">
        <span>
          {title} {accent && <span className="text-lime">{accent}</span>}
        </span>
      </h2>
      {intro && (
        <p className={`mt-4 text-[15px] leading-relaxed text-muted ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
