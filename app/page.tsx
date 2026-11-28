import { Header, Footer } from "@/components/Shell";
import { HeroStage } from "@/components/HeroStage";
import { WorkIndex } from "@/components/WorkIndex";
import { ArtGallery } from "@/components/ArtGallery";
import { AvailabilityRail } from "@/components/AvailabilityRail";
import { cases } from "@/content/cases";
import { artwork, profile } from "@/content/profile";

/* The homepage is the work: the hero, the four case studies, then a short run
   of artwork above the footer. How I work, Experience and the longer story
   live on /about. Luminary is last: it's still in development and under NDA,
   so its cover is illustrative wireframes. Asian's stays live at /work/asians
   but is off the homepage: coursework-scale next to the industry work. */
const HOME_ORDER = ["surgical-console", "ku-brand", "esri", "luminary"];
const ORG: Record<string, string> = { "surgical-console": "Karl Storz", "ku-brand": "University of Kansas", esri: "Esri", luminary: "AppTeamCarolina" };

/* the hero's three outcomes; each note is the limit that keeps the number honest */
const PROOF = [
  { value: ">50%", label: "less task time on the Luna prototype", note: "Internal simulation runs", href: "/work/surgical-console" },
  { value: "20+", label: "KU departments on one brand hub", note: "Live at brand.ku.edu", href: "/work/ku-brand" },
  { value: "50%+", label: "less time to find content at Esri", note: "A/B test against the old docs", href: "/work/esri" },
];

/* eight pieces on the homepage; the About page shows all of them */
const HOME_ART = artwork.slice(0, 8);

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

        <section className="wrap section" id="artwork" aria-labelledby="art-h">
          <h2 className="h2" id="art-h">Art I make for fun</h2>
          <p className="art-note">Art is my hobby. Outside of design, I paint digital and traditional pieces.</p>
          <ArtGallery items={HOME_ART} />
        </section>
      </main>
      <AvailabilityRail status={profile.status} />
      <Footer hole={false} />
    </>
  );
}
