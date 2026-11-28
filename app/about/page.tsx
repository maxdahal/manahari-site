/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Header, Footer } from "@/components/Shell";
import { Timeline } from "@/components/Timeline";
import { Approach } from "@/components/HomeSections";
import { ArtGallery } from "@/components/ArtGallery";
import { artwork } from "@/content/profile";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: "Product designer with frontend engineering depth, studying HCI at UNC Chapel Hill.",
};

/* About as one page, no tabs or dialogs (Nov 27, 2026, owner's ask): who I
   am, how I work, the places I've lived (a still map with each stop's story
   under it), the career chart, skills, research and awards, then my art. Each
   fact appears once; roles live in the chart, places in the map. */
const STATUS: Record<string, string> = { "In progress": "blue", Accepted: "green", Presented: "red" };
const MEDAL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6" /><path d="m8.5 14 -1.5 7 5-3 5 3-1.5-7" /></svg>
);

export default function About() {
  return (
    <>
      <Header current="About" />
      <main id="main">
        <section className="wrap section about-top" aria-labelledby="about-top">
          <h1 className="h2" id="about-top">About me</h1>
          <figure className="about-hero">
            <img
              src="/images/about-window-graded-2400.webp"
              srcSet="/images/about-window-graded-1200.webp 1200w, /images/about-window-graded-2400.webp 2400w"
              sizes="(min-width: 1440px) 1184px, 100vw"
              alt="Manahari sitting in a chair by a tall window with a laptop, and a reflection in the glass beside them"
              width={2400}
              height={1500}
            />
          </figure>
          <div className="about-split">
          <div className="about-intro">
            <p>I’m a product designer with frontend engineering depth, working on my M.S. in Information Science (HCI) at UNC Chapel Hill. Before that I earned a B.S. in Computer Science at BYU-Idaho, then spent three years designing and building websites at the University of Kansas.</p>
            <p>My work sits where complex workflows meet production code. Along with the screens, I think in states, tokens, accessibility rules and edge cases.</p>
            <p>I like hard problems where mistakes cost a lot: real-time controls for a robotic surgical console, a university-wide brand system, and accessible campus navigation.</p>
            <dl className="about-facts">
              {about.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
          </div>
          <figure className="about-detail">
            <img
              src="/images/about-laptop-1600.webp"
              srcSet="/images/about-laptop-800.webp 800w, /images/about-laptop-1600.webp 1600w"
              sizes="(min-width: 900px) 460px, 100vw"
              alt="Close-up of hands typing on a laptop, a KU Jayhawk tumbler on the side table"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </figure>
          </div>
        </section>

        <Approach />

        <section className="wrap section" aria-labelledby="journey-h">
          <h2 className="h2" id="journey-h">From Nepal to North Carolina</h2>
          <ol className="journey">
            {about.places.map((p) => (
              <li key={p.place}>
                <i className={`journey__dot${p.place === "Nepal" ? " journey__dot--np" : ""}`} aria-hidden="true" />
                <h3>{p.place}</h3>
                <time>{p.when}</time>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap section" aria-labelledby="career-h">
          <h2 className="h2" id="career-h">Where I’ve worked and studied</h2>
          <div style={{ marginTop: "clamp(28px, 3vw, 40px)" }}>
            <Timeline />
          </div>
        </section>

        <section className="wrap section" aria-labelledby="skills-h">
          <h2 className="h2" id="skills-h">Skills and expertise</h2>
          <div className="skills" style={{ marginTop: "clamp(28px, 3vw, 40px)" }}>
            {Object.entries(about.skills).map(([group, list]) => (
              <div key={group}>
                <h3>{group}</h3>
                <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section" aria-labelledby="rec-h">
          <h2 className="h2" id="rec-h">Research and recognition</h2>
          <div className="recog">
            <div>
              <h3 className="recog__h">Research</h3>
              <ul className="recog__research">
                {about.rec.Research.map(([title, note, status]) => (
                  <li key={title}>
                    <span><b>{title}</b>{note ? <span className="muted"> {note}</span> : null}</span>
                    <span className={`badge badge--${STATUS[status] ?? "blue"}`}>{status}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="recog__h">Awards and honors</h3>
              <ul className="awards">
                {about.rec["Awards & honors"].map(([title, note, when], i) => (
                  <li key={title} className={`award${i === 0 ? " award--featured" : ""}`}>
                    {MEDAL}
                    <b>{title}</b>
                    {about.awardNotes[title] ? <span className="award__note">{about.awardNotes[title]}</span> : null}
                    <time>{note ? `${note} · ${when}` : when}</time>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap section" id="artwork" aria-labelledby="art-h">
          <h2 className="h2" id="art-h">Outside the screen</h2>
          <p className="art-note">I paint, both digital and traditional pieces, and I like world-building and sketching. Here’s some of it.</p>
          <ArtGallery items={artwork} />
        </section>
      </main>
      <Footer />
    </>
  );
}
