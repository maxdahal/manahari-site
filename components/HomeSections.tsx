import Link from "next/link";
import { ENTRIES } from "./Timeline";

/* Two short homepage sections between the work and About.
   - Approach: three ways I work, each backed by a project the reader can open.
   - Experience: every role on the page, so nobody has to open a dialog to see
     where I've worked. Same data as the timeline in the About dialog. */

const APPROACH = [
  {
    title: "I question the brief",
    text: "At Karl Storz the brief asked for video annotation tools. I widened the goal to help everyone in the operating room see what the surgeon sees, without making the surgeon look away.",
    link: { href: "/work/surgical-console", text: "Luna Surgical Console" },
  },
  {
    title: "I design the system, then the screens",
    text: "On Luna I wrote the component rules and one alert scale before drawing full screens, then built and updated 100+ Figma components. At Esri I designed the documentation site for the Calcite design system.",
    link: { href: "/work/esri", text: "Esri Calcite" },
  },
  {
    title: "I build what I design",
    text: "At KU I designed and built 100+ pages and sites, and co-owned the brand site with one other developer, so I know what a layout choice costs in performance, accessibility and engineering time. I built this site too.",
    link: { href: "/work/ku-brand", text: "KU Brand" },
  },
];

export function Approach() {
  return (
    <section className="wrap section" id="approach" aria-labelledby="approach-h">
      <h2 className="h2" id="approach-h">How I work</h2>
      <ol className="approach">
        {APPROACH.map((a) => (
          <li key={a.title}>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
            <Link prefetch={false} href={a.link.href} className="approach__go">
              {a.link.text}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

const DEGREE: Record<string, string> = { "UNC Chapel Hill": "M.S. Information Science (HCI)", "BYU-Idaho": "B.S. Computer Science" };

export function Experience() {
  const work = ENTRIES.filter((e) => e.kind !== "education");
  const school = ENTRIES.filter((e) => e.kind === "education");
  return (
    <section className="wrap section" id="experience" aria-labelledby="experience-h">
      <h2 className="h2" id="experience-h">Experience</h2>
      <div className="xp">
        <div>
        <h3 className="xp__label" id="xp-work">Work</h3>
        <ol className="xp__list" aria-labelledby="xp-work">
          {work.map((e) => (
            <li key={e.org + e.title}>
              <h3>{e.org}</h3>
              <p>{e.title}</p>
              <time>{e.dates}</time>
            </li>
          ))}
        </ol>
        </div>
        <div className="xp__edu">
          <h3 className="xp__label">Education</h3>
          <ul>
            {school.map((e) => (
              <li key={e.org}>
                <b>{DEGREE[e.org] ?? e.title}</b>
                <span>{e.org}</span>
                <time>{e.dates}</time>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
