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

/* the hero's three outcomes; each note is the limit that keeps the number honest */
const PROOF = [
  { value: "5-10 → <4", label: "clicks per person to set up a surgical case on Luna", note: "Internal simulation runs", href: "/work/surgical-console" },
  { value: "100+", label: "KU pages and sites I designed and built", note: "Brand site live at brand.ku.edu", href: "/work/ku-brand" },
  { value: "2 → 0", label: "back-and-forth clicks to compare a component’s variants at Esri", note: "A/B test against the old docs", href: "/work/esri" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroStage status={profile.status} resume={profile.resume} proof={PROOF} />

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
