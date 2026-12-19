import { Header, Footer } from "@/components/Shell";
import { HeroStage } from "@/components/HeroStage";
import { WorkTiles, type WorkTile } from "@/components/WorkTiles";
import { Built } from "@/components/Built";
import { ArtDialog } from "@/components/ArtDialog";
import { cases, caseMeta } from "@/content/cases";
import { artwork, profile } from "@/content/profile";

const HOME_ORDER = ["surgical-console", "ku-brand", "esri", "luminary"];
const ORG: Record<string, string> = {
  "surgical-console": "Karl Storz",
  "ku-brand": "University of Kansas",
  esri: "Esri",
  luminary: "AppTeamCarolina",
};
/* Apple-style tiles (Dec 12, 2026): one line each, then where each tile sits and its tone */
const TILE: Record<string, Pick<WorkTile, "summary" | "size" | "tone">> = {
  "surgical-console": { summary: "Case setup cut from 10 to 5 minutes, and under 4 taps.", size: "full", tone: "dark" },
  "ku-brand": { summary: "One brand hub for 20+ departments.", size: "half", tone: "light" },
  esri: { summary: "Component lookup cut from about a minute to 5 seconds.", size: "half", tone: "dark" },
  luminary: { summary: "Accessible campus routing, tested with 50+ students.", size: "full", tone: "light" },
};

const HIGHLIGHTS = [
  { value: "10 → 5 min", label: "Faster case setup", detail: "Cut from 5–10 clicks per person to under 4 taps in Luna simulations at Karl Storz." },
  { value: "100,000+", label: "KU visitors", detail: "Designed and built sites across hundreds of domains serving 50,000+ people; ~1 min longer visits." },
  { value: "5 sec", label: "Component lookup", detail: "Down from nearly a minute in moderated A/B tests at Esri." },
  { value: "50+", label: "Usability sessions", detail: "Tested Luminary routing with students, including 30+ with mobility needs." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroStage status={profile.status} resume={profile.resume} />

        <WorkTiles
          items={HOME_ORDER.map((slug) => cases.find((c) => c.slug === slug)!).map((c) => {
            const pic = c.card ?? c.cover;
            const demo = c.actions?.find((a) => a.href.startsWith("#"));
            return {
              slug: c.slug,
              title: c.title,
              org: ORG[c.slug] ?? "",
              pic: { src: pic.src, w: pic.w, h: pic.h },
              demo: demo ? { label: demo.label, href: demo.href } : undefined,
              contain: c.slug === "luminary",
              meta: caseMeta(c),
              tags: c.tags ?? [],
              ...TILE[c.slug],
            };
          })}
        />

        {/* Editorial bento introduction: portrait alongside 4 verified impact tiles */}
        <section className="wrap bento-sec" aria-labelledby="about-home-h">
          <header className="sec-head">
            <h2 className="h2" id="about-home-h">
              Hi, I’m Manahari, originally from <span className="nepal">Nepal<NepalFlag /></span><span className="h-dot">.</span>
            </h2>
            <p className="sec-head__sub">
              I work on design systems, developer tools, and interfaces where mistakes cost a lot.
            </p>
          </header>

          <div className="bento">
            <figure className="bento__photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/intro-gala-690.webp"
                width={690}
                height={690}
                loading="lazy"
                decoding="async"
                alt="Manahari in a dark suit, smiling at a gala, with flowers on a table and guests blurred in the foreground"
              />
              <figcaption>Emerging scholar, University of Louisiana at Monroe gala, 2018.</figcaption>
            </figure>

            <ul className="bento__stats" aria-label="Selected outcomes">
              {HIGHLIGHTS.map((h) => (
                <li key={h.label} className="bento__card">
                  <b>{h.value}</b>
                  <strong>{h.label}</strong>
                  <span>{h.detail}</span>
                </li>
              ))}
            </ul>
          </div>

        </section>

        <Built />

        <ArtDialog items={artwork} title="Art I make for fun" note="Art is my hobby. Outside of design, I paint digital and traditional pieces." />
      </main>
      <Footer />
    </>
  );
}

function NepalFlag() {
  return (
    <svg className="nepal__flag" viewBox="-18 -5 66 89" aria-hidden="true" focusable="false">
      <path d="M-15 37.57h60L-15 0v80h60l-60-60z" fill="#DC143C" stroke="#003893" strokeWidth="5.16" strokeLinejoin="miter" paintOrder="stroke" />
      <g fill="#fff">
        <path d="M-11.95 25a11.95 11.95 0 0 0 23.9 0a16 16 0 0 1-23.9 0z" />
        <path d={star(0, 24.6, 6, 4, 8)} />
        <path d={star(0, 58.7, 10.6, 6.8, 12)} />
      </g>
    </svg>
  );
}

function star(cx: number, cy: number, outer: number, inner: number, n: number) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? inner : outer, a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}
