/** JSON-LD is how a business with no existing web presence gets a knowledge
 *  panel and rich results. This client currently has neither, so it earns its
 *  place on every page. */
export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // The payload is our own content, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
