/* eslint-disable @next/next/no-img-element */
import { BeforeAfter } from "@/components/BeforeAfter";

type Pic = { src: string; small?: string; w: number; h: number; alt: string };

/* Things I've built (Dec 5, 2026, owner's ask): side projects I designed and
   coded myself, under the case studies. Each links out to its live site. */
/* before: a plain Canvas shot of the same page, shown in a before/after slider */
const ITEMS: { title: string; meta: string; text: string; href: string; cta: string; storeHref?: string; storeCta?: string; img: Pic & { small: string }; before?: Pic }[] = [
  {
    title: "uxlabs",
    meta: "Web app & npm package · 2026",
    text: "UX research tools and templates are often locked behind expensive subscriptions or sign-up walls. I designed and built uxlabs, a free web app with 10 interactive tools, 19 templates, 7 study workflows, and 16 UX guides that run locally in your browser with no account and zero tracking. The 9 checkers and calculators are also published on npm as a zero-dependency React package.",
    storeHref: "https://maxdahal.github.io/uxlabs/",
    storeCta: "Open uxlabs",
    href: "https://www.npmjs.com/package/uxlabs",
    cta: "View on npm",
    img: { src: "/images/uxlabs-1600.jpg", small: "/images/uxlabs-800.jpg", w: 1600, h: 900, alt: "uxlabs homepage showing the local UX research tools header, privacy guarantees, and interactive WCAG contrast checker" },
  },
  {
    title: "StudyRoom for Canvas",
    meta: "Chrome extension · 2026",
    text: "Canvas holds every syllabus, grade and deadline, but its layout feels cramped. I designed and built StudyRoom, a Chrome extension that gives Canvas light and dark themes, a deadline panel and a focus timer without hiding anything Canvas shows. It runs in the browser and collects no data.",
    href: "https://maxdahal.github.io/studyroom/",
    cta: "Visit the StudyRoom website",
    storeHref: "https://chromewebstore.google.com/detail/studyroom-for-canvas/ponagopmlcojbeanjdlgklinjglkiiho",
    storeCta: "Add to Chrome",
    img: { src: "/images/studyroom-after-1600.webp", small: "/images/studyroom-after-800.webp", w: 1600, h: 840, alt: "The same Canvas dashboard with StudyRoom on: a dark theme, a sidebar, a compact course list and an Up next panel of deadlines" },
    before: { src: "/images/studyroom-before-1600.webp", small: "/images/studyroom-before-800.webp", w: 1600, h: 840, alt: "Plain Canvas dashboard: big course-card pictures and a long To Do list on the right" },
  },
];

export function Built() {
  return (
    <section className="wrap built" id="built" aria-labelledby="built-h">
      <header className="sec-head">
        <h2 className="h2" id="built-h">Things I’ve built<span className="h-dot">.</span></h2>
        <p className="sec-head__sub">Side projects designed and shipped on my own.</p>
      </header>
      <ul className="built__list">
        {ITEMS.map((it) => (
          <li key={it.title} className="built__item built__card">
            <div className="built__text">
              <h3 className="built__title">{it.title}</h3>
              <p className="built__meta">{it.meta}</p>
              <p className="built__desc">{it.text}</p>
              <div className="built__acts">
                {it.storeHref && (
                  <a className="btn btn--primary built__go" href={it.storeHref} target="_blank" rel="noopener noreferrer">
                    {it.storeCta ?? "Add to Chrome"}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                <a className="btn btn--soft built__go" href={it.href} target="_blank" rel="noopener noreferrer">
                  {it.cta}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
            <figure className="built__fig">
              {it.before ? (
                <BeforeAfter before={it.before} after={it.img} beforeLabel="Canvas" afterLabel="StudyRoom" />
              ) : (
              <img src={it.img.src} srcSet={`${it.img.small} 800w, ${it.img.src} 1600w`} sizes="(min-width: 900px) 640px, 100vw" width={it.img.w} height={it.img.h} alt={it.img.alt} loading="lazy" decoding="async" />
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
