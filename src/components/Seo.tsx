// Per-page <head> tags (title, description, Open Graph, Twitter, canonical, JSON-LD),
// carried over verbatim from the WordPress/Rank Math output. React hoists them into <head>.
type Meta = { name?: string; property?: string; content: string };

export default function Seo({ title, meta, canonical, schema }: { title: string; meta: readonly Meta[]; canonical: string | null; schema: string | null }) {
  return (
    <>
      <title>{title}</title>
      {meta.map((m, i) => (m.property ? <meta key={i} property={m.property} content={m.content} /> : <meta key={i} name={m.name} content={m.content} />))}
      {canonical && <link rel="canonical" href={canonical} />}
      {schema && <script type="application/ld+json" className="rank-math-schema" dangerouslySetInnerHTML={{ __html: schema }} />}
    </>
  );
}
