/* Things I've built: compact side-project cards under the case studies so they
   stay secondary to the main UX case studies. */
const ITEMS: { title: string; href: string; cta: string }[] = [
  {
    title: "uxlabs",
    href: "https://maxdahal.github.io/uxlabs/",
    cta: "Open uxlabs",
  },
  {
    title: "StudyRoom for Canvas",
    href: "https://chromewebstore.google.com/detail/studyroom-for-canvas/ponagopmlcojbeanjdlgklinjglkiiho",
    cta: "Add to Chrome",
  },
];

export function Built() {
  return (
    <section className="wrap built" id="built" aria-labelledby="built-h">
      <header className="sec-head">
        <h2 className="h2" id="built-h">Things I’ve built<span className="h-dot">.</span></h2>
      </header>
      <ul className="built__list">
        {ITEMS.map((it) => (
          <li key={it.title} className="built__card">
            <h3 className="built__title">{it.title}</h3>
            <a className="btn btn--soft built__go" href={it.href} target="_blank" rel="noopener noreferrer">
              {it.cta}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
