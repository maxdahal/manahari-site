import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { HashScroll } from "@/components/HashScroll";
import { ScrollFx } from "@/components/ScrollFx";

/* One family for everything: Manrope (Dec 6, 2026, owner's pick), the font of the
   shared Material 3 design system used across all the owner's projects. */
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans", display: "swap" });

/* set NEXT_PUBLIC_SITE_URL to the real domain before launch */
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL("https://manaharidahal.me"),
  title: { default: "Manahari Dahal", template: "%s · Manahari Dahal" },
  description: "Manahari Dahal, a product designer with frontend engineering depth: design systems, developer tooling and high-stakes software. Case studies: Luna Surgical Console (Karl Storz), KU Brand, Esri Calcite and Luminary.",
  openGraph: { type: "website", siteName: "Manahari Dahal", images: ["/images/card-console.webp"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

/* applies a remembered theme before paint, so there is no flash */
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.classList.add(t)}catch(e){}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Manahari Dahal",
  jobTitle: "Product Designer and UX Designer",
  url: SITE,
  sameAs: ["https://www.linkedin.com/in/manaharidahal/", "https://dribbble.com/manaharidahal", "https://github.com/maxdahal"],
  alumniOf: ["University of North Carolina at Chapel Hill", "Brigham Young University-Idaho"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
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
