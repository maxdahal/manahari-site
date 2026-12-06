import Link from "next/link";
import { Header, Footer } from "@/components/Shell";
import { HeroStage } from "@/components/HeroStage";
import { WorkIndex } from "@/components/WorkIndex";
import { Built } from "@/components/Built";
import { ArtDialog } from "@/components/ArtDialog";
import { AvailabilityRail } from "@/components/AvailabilityRail";
import { cases } from "@/content/cases";
import { artwork, profile } from "@/content/profile";

/* The homepage is the work: the hero, the four case studies, then a short run
   the artwork, behind a button that opens it in a dialog,. How I work, Experience and the longer story
   live on /about. Luminary is last: it's still in development and under NDA,
   so its cover is illustrative wireframes. Asian's stays live at /work/asians
   but is off the homepage: coursework-scale next to the industry work. */
const HOME_ORDER = ["surgical-console", "ku-brand", "esri", "luminary"];
const ORG: Record<string, string> = { "surgical-console": "Karl Storz", "ku-brand": "University of Kansas", esri: "Esri", luminary: "AppTeamCarolina" };


export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroStage status={profile.status} resume={profile.resume} />

        {/* the intro under the hero: who I am, then the three outcomes as a sentence;
            each company links to its case study, and the green underline marks the links */}
        <section className="wrap intro" aria-label="Introduction">
          <div className="intro__text">
          <p className="intro__lead">Hi, I’m Manahari, originally from <span className="nepal">Nepal<NepalFlag /></span>. I work on design systems, developer tools and interfaces where mistakes cost a lot.</p>
          <p className="intro__more">
            Most recently I was a UX design intern at <Link prefetch={false} href="/work/surgical-console">Karl Storz</Link>, where my design for the Luna surgical console cut setup from 5-10 clicks per person to under 4 in simulation runs.
            At the <Link prefetch={false} href="/work/ku-brand">University of Kansas</Link> I designed and built more than 100 pages and sites.
            At <Link prefetch={false} href="/work/esri">Esri</Link> I built a docs site for the Calcite Design System that puts a component’s variants on one page, so comparing them takes no back-and-forth clicks.
          </p>
          </div>
          {/* cropped from a ULM gala photo, spring 2018; the guests in front are blurred further */}
          <figure className="intro__photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/intro-gala-690.webp" width={690} height={690} loading="lazy" decoding="async"
              alt="Manahari in a dark suit, smiling at a gala, with flowers on a table and guests blurred in the foreground" />
            <figcaption>Recognized as an emerging scholar at the University of Louisiana at Monroe gala, spring 2018.</figcaption>
          </figure>
        </section>

        <WorkIndex
          items={HOME_ORDER.map((slug) => cases.find((c) => c.slug === slug)!).map((c) => {
            // Luna shows the same picture as its case study's hero (owner's ask, Nov 28)
            const pic = c.slug === "surgical-console" ? c.cover : c.card ?? c.cover;
            return { slug: c.slug, title: c.title, org: ORG[c.slug] ?? "", years: c.years, short: c.short, glance: c.glance, pic: { src: pic.src, w: pic.w, h: pic.h }, contain: pic.src.endsWith(".svg") || c.slug === "esri", whole: c.slug === "surgical-console" };
          })}
        />

        <Built />

        <ArtDialog items={artwork} title="Art I make for fun" note="Art is my hobby. Outside of design, I paint digital and traditional pieces." />
      </main>
      <AvailabilityRail status={profile.status} />
      <Footer hole={false} />
    </>
  );
}

/* Nepal's flag, small and inline after the word: the crimson double pennant
   with its blue border, the moon above and the sun below. Decorative; the word
   says Nepal. Geometry follows the flag's construction, simplified to read at
   text size. */
function NepalFlag() {
  return (
    <svg className="nepal__flag" viewBox="-18 -5 66 89" aria-hidden="true" focusable="false">
      <path d="M-15 37.57h60L-15 0v80h60l-60-60z" fill="#DC143C" stroke="#003893" strokeWidth="5.16" strokeLinejoin="miter" paintOrder="stroke" />
      {/* the border is painted under the red, so only its outer half shows and
          the edges where the two pennants overlap stay hidden */}
      <g fill="#fff">
        {/* the moon: a crescent, horns up, with its rayed face in the cup */}
        <path d="M-11.95 25a11.95 11.95 0 0 0 23.9 0a16 16 0 0 1-23.9 0z" />
        <path d={star(0, 24.6, 6, 4, 8)} />
        {/* the sun: twelve rays */}
        <path d={star(0, 58.7, 10.6, 6.8, 12)} />
      </g>
    </svg>
  );
}

/* a disc with n triangular rays, for the flag's moon and sun */
function star(cx: number, cy: number, outer: number, inner: number, n: number) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? inner : outer, a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

