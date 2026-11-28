import Link from "next/link";
import { Header, Footer } from "@/components/Shell";
import { HeroStage } from "@/components/HeroStage";
import { WorkIndex } from "@/components/WorkIndex";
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
          <p className="intro__lead">I’m Manahari. I work on design systems, developer tools and interfaces where mistakes cost a lot.</p>
          <p className="intro__more">
            Most recently I was a UX design intern at <Link prefetch={false} href="/work/surgical-console">Karl Storz</Link>, where my design for the Luna surgical console cut setup from 5-10 clicks per person to under 4 in simulation runs.
            At the <Link prefetch={false} href="/work/ku-brand">University of Kansas</Link> I designed and built more than 100 pages and sites.
            At <Link prefetch={false} href="/work/esri">Esri</Link> I built a docs site for the Calcite Design System that puts a component’s variants on one page, so comparing them takes no back-and-forth clicks.
          </p>
        </section>

        <WorkIndex
          items={HOME_ORDER.map((slug) => cases.find((c) => c.slug === slug)!).map((c) => {
            const pic = c.card ?? c.cover;
            return { slug: c.slug, title: c.title, org: ORG[c.slug] ?? "", years: c.years, short: c.short, glance: c.glance, pic: { src: pic.src, w: pic.w, h: pic.h }, contain: pic.src.endsWith(".svg") || c.slug === "esri" };
          })}
        />

        <ArtDialog items={artwork} title="Art I make for fun" note="Art is my hobby. Outside of design, I paint digital and traditional pieces." />
      </main>
      <AvailabilityRail status={profile.status} />
      <Footer hole={false} />
    </>
  );
}
