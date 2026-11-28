import type { Metadata, Viewport } from "next";
import { Antonio, Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";
import { HashScroll } from "@/components/HashScroll";
import { ScrollFx } from "@/components/ScrollFx";

/* Body: Atkinson Hyperlegible Next (Braille Institute), built so similar
   letters can't be confused. Weights 400, 500, 600 only. */
const sans = Atkinson_Hyperlegible_Next({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
/* Headers (Nov 27, 2026, owner's pick): Antonio, a tall condensed sans, for
   the hero, page titles and section titles. Body text stays Atkinson. */
const display = Antonio({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-antonio", display: "swap" });

/* set NEXT_PUBLIC_SITE_URL to the real domain before launch */
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Manahari Dahal", template: "%s · Manahari Dahal" },
  description: "Manahari Dahal, a product designer with frontend engineering depth: design systems, developer tooling and high-stakes software. Case studies: Luna Surgical Console (Karl Storz), KU Brand, Esri Calcite and Luminary.",
  openGraph: { type: "website", siteName: "Manahari Dahal", images: ["/images/card-console.webp"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EEEDE2" },
    { media: "(prefers-color-scheme: dark)", color: "#101D16" },
  ],
};

/* applies a remembered theme before paint, so there is no flash */
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.classList.add(t)}catch(e){}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Manahari Dahal",
  jobTitle: "UX Designer, Product Designer and UX Engineer",
  url: SITE,
  sameAs: ["https://www.linkedin.com/in/manaharidahal/", "https://dribbble.com/manaharidahal"],
  alumniOf: ["University of North Carolina at Chapel Hill", "Brigham Young University-Idaho"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body suppressHydrationWarning>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <HashScroll />
        <ScrollFx />
      </body>
    </html>
  );
}
