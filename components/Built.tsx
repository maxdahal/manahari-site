/* eslint-disable @next/next/no-img-element */

/* Things I've built (Dec 5, 2026, owner's ask): side projects I designed and
   coded myself, under the case studies. Each links out to its live site. */
const ITEMS = [
  {
    title: "StudyRoom for Canvas",
    meta: "Chrome extension · 2026",
    text: "Canvas holds every syllabus, grade and deadline, but its layout feels cramped. I designed and built StudyRoom, a Chrome extension that gives Canvas light and dark themes, a deadline panel and a focus timer without hiding anything Canvas shows. It runs in the browser and collects no data.",
    href: "https://maxdahal.github.io/studyroom/",
    cta: "Visit the StudyRoom website",
    img: { src: "/images/studyroom-dash-1600.webp", small: "/images/studyroom-dash-800.webp", w: 1600, h: 1000, alt: "StudyRoom’s Canvas dashboard with a sidebar, course cards and an Up next panel of deadlines, shown with sample courses" },
  },
];

export function Built() {
  return (
    <section className="wrap built" id="built" aria-labelledby="built-h">
      <h2 className="h2" id="built-h">Things I’ve built<span className="h-dot">.</span></h2>
      <ul className="built__list">
        {ITEMS.map((it) => (
          <li key={it.title} className="built__item">
            <div className="built__text">
              <h3 className="built__title">{it.title}</h3>
              <p className="built__meta">{it.meta}</p>
              <p className="built__desc">{it.text}</p>
              <a className="btn btn--line built__go" href={it.href} target="_blank" rel="noopener">
                {it.cta}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <figure className="built__fig">
              <img src={it.img.src} srcSet={`${it.img.small} 800w, ${it.img.src} 1600w`} sizes="(min-width: 900px) 640px, 100vw" width={it.img.w} height={it.img.h} alt={it.img.alt} loading="lazy" decoding="async" />
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
