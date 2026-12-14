/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/Shell";
import { Blocks } from "@/components/Blocks";
import { Toc } from "@/components/Toc";
import { cases, getCase, caseMeta } from "@/content/cases";
import { profile } from "@/content/profile";
import type { Block } from "@/content/types";

/* a part with no image and little text gets less air above it */
const isShort = (blocks: Block[]) =>
  blocks.every((b) => !["figure", "gallery", "split", "stages", "armpanel", "kusandbox", "calcitesandbox", "casesetup", "lunaeditor", "versions"].includes(b.type)) &&
  JSON.stringify(blocks).length < 900;


export const dynamicParams = false;
export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  return { title: c.title, description: `${c.short} ${c.metrics[0].value} ${c.metrics[0].label}.`, openGraph: { images: [c.cover.src] } };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  /* Asian's is off the homepage, so it isn't suggested here either */
  const others = cases.filter((o) => o.slug !== c.slug && o.slug !== "asians");
  /* v1's acts, in order: each groups the parts that follow it */
  const acts: { id: string; title: string; parts: typeof c.sections }[] = [];
  for (const s of c.sections) {
    const last = acts[acts.length - 1];
    if (last && last.title === s.stage) last.parts.push(s);
    else acts.push({ id: `act-${acts.length + 1}`, title: s.stage, parts: [s] });
  }
  const toc = [...acts.map((a) => ({ id: a.id, title: a.title, parts: a.parts.map((p) => ({ id: p.id, title: p.title, play: p.blocks.some((b) => b.type === "armpanel" || b.type === "kusandbox" || b.type === "calcitesandbox" || b.type === "lunaeditor") })) })), { id: "takeaways", title: "Takeaways", parts: [] }];
  const sections = [...acts.map((a) => ({ id: a.id, title: a.title })), { id: "takeaways", title: "Takeaways" }];
  const org = (c.spec.find((s) => s.label === "Organization") ?? c.spec.find((s) => s.label === "Product"))?.value.split(" (")[0];

  return (
    <>
      <Header current="Work" sections={sections} />
      <main id="main">
        {/* Apple product-page layout (Dec 12, 2026, owner's ask): one site header only,
            a hero over a wide cover, the highlights as big numbers, the
            project facts as a spec grid, then each act under a centered headline
            with text in one comfortable reading column and visuals wider. */}
        <article id="top" className="cs ap-case">
          {/* the sections rail on the left (laptops and up); the case study reads in the column beside it */}
          <aside className="cs__side ap-side">
            <Toc acts={toc} />
          </aside>
          <div className="ap-main">
          <header className="ap-hero">
            {org ? <p className="ap-hero__eyebrow">{org}</p> : null}
            <h1 className="ap-hero__title">{c.heading ?? c.title}</h1>
            {c.part ? <p className="ap-hero__sub">{c.part}</p> : null}
            {c.actions?.length ? (
              <div className="ap-hero__acts">
                {c.actions.slice(0, 2).map((a, i) => {
                  const out = a.href.startsWith("http");
                  return (
                    <a key={a.href} className={i === 0 ? "btn btn--primary" : "ap-link"} href={a.href} {...(out ? { target: "_blank", rel: "noopener" } : {})}>
                      {a.label}
                      {out ? <span className="sr-only"> (opens in a new tab)</span> : null}
                      {i > 0 ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg> : null}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </header>
          <figure className="ap-cover">
            <img src={c.cover.src} alt={c.cover.alt} width={c.cover.w} height={c.cover.h} />
          </figure>

          <section className="ap-band" aria-labelledby="highlights-h">
            <h2 className="ap-sec__h" id="highlights-h">The highlights.</h2>
            {c.problem ? <p className="ap-lead">{c.problem}</p> : null}
            <ul className="ap-stats">
              {c.metrics.map((m) => (
                <li key={m.label}><b>{m.value}</b><span>{m.label}</span></li>
              ))}
            </ul>
            <p className="caveat ap-caveat"><span className="pin" aria-hidden="true">i</span><span>{c.caveat}</span></p>
          </section>

          <section className="ap-specs" aria-labelledby="specs-h">
            <h2 className="ap-specs__h" id="specs-h">Project details</h2>
            <dl className="ap-specs__grid">
              {c.spec.map((s) => (
                <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
              ))}
            </dl>
          </section>

          <div className="ap-body">
            {acts.map((a) => (
              <section key={a.id} id={a.id} className="case-act ap-act" aria-labelledby={`${a.id}-h`}>
                <h2 className="ap-sec__h" id={`${a.id}-h`}>{a.title}</h2>
                {a.parts.map((s) => (
                  <section key={s.id} id={s.id} className={`case-section${isShort(s.blocks) ? " case-section--short" : ""}`} aria-labelledby={`${s.id}-h`}>
                    {s.title !== a.title ? <h3 className="h3 case-part__h" id={`${s.id}-h`}>{s.title}</h3> : <span id={`${s.id}-h`} hidden>{s.title}</span>}
                    <Blocks blocks={s.blocks} />
                  </section>
                ))}
              </section>
            ))}
            <section id="takeaways" className="case-act ap-act" aria-labelledby="takeaways-h">
              <h2 className="ap-sec__h" id="takeaways-h">Takeaways</h2>
              <ul className="ap-takeaways">
                {c.takeaways.map((t) => (
                  <li key={t.title}><b>{t.title}</b><span>{t.text}</span></li>
                ))}
              </ul>
              {c.note ? <p className="caveat ap-caveat"><span className="pin" aria-hidden="true">i</span><span>{c.note}</span></p> : null}
              <div className="ap-end">
                <a className="btn btn--primary" href={profile.resume} target="_blank" rel="noopener">Resume (PDF)<span className="sr-only"> (opens in a new tab)</span></a>
                <a className="btn btn--soft" href={`mailto:${profile.email}`}>Get in touch</a>
              </div>
            </section>
          </div>
          </div>
        </article>

        <section className="wrap ap-more" aria-labelledby="more-h">
            <h2 className="ap-sec__h" id="more-h">More projects.</h2>
            <ul className="next-case ap-more__list">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link prefetch={false} href={`/work/${o.slug}`}>
                    <img src={o.cover.src} alt="" width={o.cover.w} height={o.cover.h} loading="lazy" />
                    <b>{o.title}</b>
                    <span>{o.short}</span>
                    <small className="ap-more__meta">{caseMeta(o).join("  ·  ")}</small>
                  </Link>
                </li>
              ))}
            </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
