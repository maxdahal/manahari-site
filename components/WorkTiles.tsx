import Link from "next/link";

export type WorkTile = {
  slug: string;
  title: string;
  org: string;
  summary: string;
  /** one caption line under the summary: role, years, kind of work */
  meta: string[];
  /** methods, shown as outlined pills */
  tags: string[];
  pic: { src: string; w: number; h: number };
  /** a link straight to the case study's demo, when it has one */
  demo?: { label: string; href: string };
  size: "full" | "half";
  tone: "dark" | "light";
  contain?: boolean;
};

/* Case studies as Apple homepage tiles (Dec 12, 2026, owner's ask): each tile
   leads with centered text (company, name, one line, a blue pill and a text
   link) and the work rises from the bottom edge. Full-width and half-width
   tiles alternate black and light grey, like apple.com. */
export function WorkTiles({ items }: { items: WorkTile[] }) {
  return (
    <section className="tiles-sec" id="work" aria-labelledby="work-h">
      <h2 className="sr-only" id="work-h">Case studies</h2>
      <ul className="tiles">
        {items.map((t, i) => (
          <li key={t.slug} className={`tile tile--${t.size} tile--${t.tone}`}>
            <div className="tile__text">
              <p className="tile__eyebrow">{t.org}</p>
              <h3 className="tile__title">{t.title}</h3>
              <p className="tile__sub">{t.summary}</p>
              <p className="tile__meta">
                {t.meta.map((m, j) => (
                  <span key={m}>{j > 0 ? <span className="tile__dot" aria-hidden="true">·</span> : null}{m}</span>
                ))}
              </p>
              {t.tags.length ? <Tags items={t.tags} /> : null}
              <div className="tile__acts">
                <Link prefetch={false} href={`/work/${t.slug}`} className="btn btn--primary tile__btn">
                  Read the case study<span className="sr-only">: {t.title}</span>
                </Link>
                {t.demo ? (
                  <Link prefetch={false} href={`/work/${t.slug}${t.demo.href}`} className="tile__link">
                    {t.demo.label}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
                  </Link>
                ) : null}
              </div>
            </div>
            <Link prefetch={false} href={`/work/${t.slug}`} className={`tile__media${t.contain ? " is-contain" : ""}`} tabIndex={-1} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.pic.src} alt="" width={t.pic.w} height={t.pic.h} loading={i < 1 ? "eager" : "lazy"} decoding="async" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* Outlined pills: no fill, a hairline, muted text (Dribbble reference) */
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Methods">
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}
