import { Header, Footer } from "@/components/Shell";
import { HeroStage } from "@/components/HeroStage";
import { WorkIndex } from "@/components/WorkIndex";
import { ArtGallery } from "@/components/ArtGallery";
import { AboutSection } from "@/components/AboutSection";
import { AvailabilityRail } from "@/components/AvailabilityRail";
import { Approach, Experience } from "@/components/HomeSections";
import { cases } from "@/content/cases";
import { artwork, profile } from "@/content/profile";

/* the three featured studies, in order. Luminary sits under them as a smaller
   entry: it's still in development and under NDA, so it has no screens or
   outcome to show yet. Asian's stays live at /work/asians but is off the
   homepage: coursework-scale next to the industry work. */
const HOME_ORDER = ["surgical-console", "ku-brand", "esri"];
const HOME_MORE = ["luminary"];

/* the hero's three outcomes; each note is the limit that keeps the number honest */
const PROOF = [
  { value: ">50%", label: "less case-setup time on the Luna prototype", note: "Exploratory tests, 6 people", href: "/work/surgical-console" },
  { value: "+30%", label: "traffic across ku.edu after the rebrand", note: "A team result", href: "/work/ku-brand" },
  { value: "50%+", label: "better content discoverability at Esri", note: "A/B test against the old docs", href: "/work/esri" },
];

/* the hero's drifting cards: artwork, with a few work pictures mixed in */
const T = (f: string) => `/images/thumbs/${f}.jpg`;
const HERO_PICS = [
  { src: T("index-03-f2827196b8"), w: 640, h: 545 },
  { src: T("hero-ku-brand-02-b29a48186b"), w: 520, h: 371 },
  { src: T("index-05-7eab617767"), w: 512, h: 640 },
  { src: T("index-09-17d8af1698"), w: 640, h: 480 },
  { src: T("hero-asians-07-c40b497de9"), w: 520, h: 219 },
  { src: T("index-06-bdfabfe408"), w: 490, h: 640 },
  { src: T("index-02-bf139d0c00"), w: 640, h: 640 },
  { src: T("index-07-8517c6c4d5"), w: 490, h: 640 },
  { src: T("hero-card-console"), w: 520, h: 292 },
  { src: T("index-04-e40c5c0484"), w: 640, h: 452 },
  { src: T("index-08-ca15fe9d96"), w: 512, h: 640 },
  { src: T("index-11-424bf2862f"), w: 588, h: 640 },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroStage
          backdrop="hole"
          status={profile.status}
          resume={profile.resume}
          pics={HERO_PICS}
          proof={PROOF}
        />

        <WorkIndex
          items={HOME_ORDER.map((slug) => cases.find((c) => c.slug === slug)!).map((c) => {
            const pic = c.card ?? c.cover;
            return { slug: c.slug, title: c.title, years: c.years, short: c.short, glance: c.glance, pic: { src: pic.src, w: pic.w, h: pic.h }, contain: pic.src.endsWith(".svg") || c.slug === "esri" };
          })}
          more={HOME_MORE.map((slug) => cases.find((c) => c.slug === slug)!).map((c) => ({ slug: c.slug, title: c.title, years: c.years, short: c.short }))}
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
