/* eslint-disable @next/next/no-img-element */

/* Things I've built: compact visual tiles in a single row (matching the
   Artwork row feel) so side projects stay visual and scannable without
   competing with the full case studies above. */
const ITEMS: {
  title: string;
  meta: string;
  href: string;
  img: { src: string; small: string; w: number; h: number; alt: string };
}[] = [
  {
    title: "uxlabs",
    meta: "Web app & npm package",
    href: "https://maxdahal.github.io/uxlabs/",
    img: {
      src: "/images/uxlabs-1600.jpg",
      small: "/images/uxlabs-800.jpg",
      w: 1600,
      h: 900,
      alt: "uxlabs homepage showing local UX research tools and interactive WCAG contrast checker",
    },
  },
  {
    title: "StudyRoom for Canvas",
    meta: "Chrome extension",
    href: "https://maxdahal.github.io/studyroom/",
    img: {
      src: "/images/studyroom-after-1600.webp",
      small: "/images/studyroom-after-800.webp",
      w: 1600,
      h: 840,
      alt: "Canvas dashboard with StudyRoom enabled showing dark theme, sidebar, and deadline panel",
    },
  },
];

export function Built() {
  return (
    <section className="wrap built" id="built" aria-labelledby="built-h">
      <header className="sec-head built__head">
        <h2 className="h2" id="built-h">Things I’ve built<span className="h-dot">.</span></h2>
      </header>
      <ul className="built__list">
        {ITEMS.map((it) => (
          <li key={it.title}>
            <a className="built__card" href={it.href} target="_blank" rel="noopener noreferrer">
              <div className="built__thumb">
                <img
                  src={it.img.small}
                  srcSet={`${it.img.small} 800w, ${it.img.src} 1600w`}
                  sizes="(min-width: 720px) 340px, 92vw"
                  width={it.img.w}
                  height={it.img.h}
                  alt={it.img.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="built__bar">
                <div className="built__info">
                  <h3 className="built__title">{it.title}</h3>
                  <span className="built__meta">{it.meta}</span>
                </div>
                <span className="built__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
                </span>
              </div>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
