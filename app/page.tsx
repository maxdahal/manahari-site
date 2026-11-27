import { Header, Footer } from "@/components/Shell";
import { HeroStage } from "@/components/HeroStage";
import { WorkIndex } from "@/components/WorkIndex";
import { ArtGallery } from "@/components/ArtGallery";
import { AboutSection } from "@/components/AboutSection";
import { AvailabilityRail } from "@/components/AvailabilityRail";
import { Approach, Experience } from "@/components/HomeSections";
import { cases } from "@/content/cases";
import { artwork, profile } from "@/content/profile";

/* the studies in the work index, in order. Luminary is last: it's still in
   development and under NDA, so its cover is illustrative wireframes. Asian's stays live at /work/asians but is off the
   homepage: coursework-scale next to the industry work. */
const HOME_ORDER = ["surgical-console", "ku-brand", "esri", "luminary"];
const ORG: Record<string, string> = { "surgical-console": "Karl Storz", "ku-brand": "University of Kansas", esri: "Esri", luminary: "AppTeamCarolina" };

/* the hero's three outcomes; each note is the limit that keeps the number honest */
const PROOF = [
  { value: ">50%", label: "less case-setup time on the Luna prototype", note: "Exploratory tests, 6 people", href: "/work/surgical-console" },
  { value: "+30%", label: "traffic across ku.edu after the rebrand", note: "A team result", href: "/work/ku-brand" },
  { value: "50%+", label: "better content discoverability at Esri", note: "A/B test against the old docs", href: "/work/esri" },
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

        <Approach />
        <Experience />
        <AboutSection />

        <section className="section section--art" id="artwork" aria-labelledby="art-h">
          {/* every piece, flown through on scroll; full-size files, since each one comes up large */}
          <ArtGallery layout="dolly" title="Artwork" sub="Art I make for fun" items={artwork} />
        </section>
      </main>
      <AvailabilityRail status={profile.status} />
      <Footer hole={false} />
    </>
  );
}
