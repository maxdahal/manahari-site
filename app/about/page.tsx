import type { Metadata } from "next";
import { Header, Footer } from "@/components/Shell";
import { AboutSection } from "@/components/AboutSection";
import { Approach, Experience } from "@/components/HomeSections";
import { ArtGallery } from "@/components/ArtGallery";
import { artwork } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Product designer with frontend engineering depth, studying HCI at UNC Chapel Hill.",
};

/* About as a page of its own: who I am, how I work, where I've done it, my
   longer story (the tabbed dialog), and the art I make outside of work. */
const MILESTONES = [
  { title: "Medical robotics", text: "Designing operating-room console interfaces at Karl Storz." },
  { title: "Design system documentation", text: "Designing and building the documentation site for Esri’s Calcite web components." },
  { title: "Campus-scale work", text: "Rebuilding KU’s brand hub, and designing accessible campus navigation for students at UNC Chapel Hill." },
];

export default function About() {
  return (
    <>
      <Header current="About" />
      <main id="main">
        <section className="wrap section" aria-labelledby="about-top">
          <h1 className="h2" id="about-top">About me</h1>
          <div className="about-intro" style={{ marginTop: 24 }}>
            <p>I’m a product designer with frontend engineering depth, working on my M.S. in Information Science (HCI) at UNC Chapel Hill. Before that I earned a B.S. in Computer Science at BYU-Idaho, then spent three years designing and building websites at the University of Kansas.</p>
            <p>My work sits where complex workflows meet production code. Along with the screens, I think in states, tokens, accessibility rules and edge cases.</p>
          </div>
        </section>

        <Approach />

        <section className="wrap section" aria-labelledby="ms-h">
          <h2 className="h2" id="ms-h">Background</h2>
          <ul className="milestones">
            {MILESTONES.map((m) => (
              <li key={m.title}><b>{m.title}</b><span>{m.text}</span></li>
            ))}
          </ul>
        </section>

        <Experience />

        <AboutSection title="My story so far" />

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
