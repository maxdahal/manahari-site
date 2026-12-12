import Link from "next/link";

type IndexCase = {
  slug: string;
  title: string;
  org: string;
  years: string;
  short: string;
  summary: string;
  tag: string;
  pic: { src: string; w: number; h: number };
  contain?: boolean;
  topCrop?: boolean;
};

/* Clean 2x2 white studio cards on the warm canvas: crisp rounded preview on top,
   single-row title + 1-line outcome + soft domain pill underneath. */
export function WorkIndex({ items }: { items: IndexCase[] }) {
  return (
    <section className="wrap ws" id="work" aria-labelledby="work-h">
      <header className="sec-head">
        <h2 className="h2" id="work-h">Case studies<span className="h-dot">.</span></h2>
        <p className="sec-head__sub">Selected product design, design systems, and usability research work.</p>
      </header>
      <ol className="wx-grid">
        {items.map((c, i) => (
          <li key={c.slug} className="wx-card">
            <span className="wx-card__num" aria-hidden="true">{i + 1}.</span>
            <Link prefetch={false} href={`/work/${c.slug}`} className="wx-card__link">
              <div className={`wx-card__media${c.contain ? " is-contain" : ""}${c.topCrop ? " is-top" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.pic.src}
                  alt={`${c.title} interface preview`}
                  width={c.pic.w}
                  height={c.pic.h}
                  loading={i < 2 ? "eager" : "lazy"}
                />
              </div>
              <div className="wx-card__foot">
                <div className="wx-card__info">
                  <h3 className="wx-card__title">{c.title}</h3>
                  <p className="wx-card__sum">{c.summary}</p>
                </div>
                <span className="wx-card__tag">{c.tag}</span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
