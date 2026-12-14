import Link from "next/link";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";
import { MenuButton } from "./MenuButton";
import { NavSpy } from "./NavSpy";
import { RecruiterDialog } from "./RecruiterDialog";
import { ContactDialog } from "./ContactDialog";
import { SectionIndicator } from "./SectionIndicator";

/* Work is a homepage section; About is its own page. Resume and Contact
   follow in both the header and the footer. Artwork stays off the header so
   it keeps to the work; it closes the homepage and the About page. */
const NAV = [
  { href: "/#work", label: "Work" },
];

/* Full-width bar: wordmark left; links, the recruiter pill and the theme
   toggle right. Clear at the top of the page, frosted with a hairline once
   the page scrolls. On phones the links fold behind a menu button. */
/* sections: on a case study, the header also shows which part is being read */
export function Header({ current, sections }: { current?: string; sections?: { id: string; title: string }[] }) {
  const logo = (
    <Link prefetch={false} className="logo" href="/" aria-label={`${profile.name}, home`}>
      md<span className="logo__dot">.</span>
    </Link>
  );
  return (
    <header className="site-head">
      <div className="wrap site-head__bar">
        {sections?.length ? (
          <div className="site-head__lead">
            {logo}
            <SectionIndicator sections={sections} />
          </div>
        ) : logo}
        <nav className="nav" id="site-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link prefetch={false} key={n.href} href={n.href} aria-current={current?.toLowerCase() === n.label.toLowerCase() ? "page" : undefined}>
              {n.label.toLowerCase()}
            </Link>
          ))}
          <a href="https://maxdahal.github.io/uxlabs/" target="_blank" rel="noopener noreferrer">uxlabs<span className="sr-only"> (opens in a new tab)</span></a>
          <a href={profile.resume} target="_blank" rel="noopener">resume<span className="sr-only"> (PDF, opens in a new tab)</span></a>
          <a href="#contact" aria-haspopup="dialog">contact</a>
          <NavSpy />
          {/* phones: the full-screen menu ends with status and the ways to reach me */}
          <span className="nav__more">
            <span className="status"><i aria-hidden="true" />{profile.status}</span>
            <span className="nav__btns">
              <a className="btn btn--primary" href={profile.resume} target="_blank" rel="noopener">Resume<span className="sr-only"> (PDF, opens in a new tab)</span></a>
              <a className="btn btn--line" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            </span>
            <a className="nav__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          </span>
        </nav>
        <span className="site-head__end">
          <RecruiterDialog />
          <ContactDialog />
          <ThemeToggle />
          <MenuButton />
        </span>
      </div>
    </header>
  );
}

/* Clean multi-column editorial footer matching the warm canvas. */
export function Footer() {
  return (
    <footer className="site-foot site-foot--calm">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link prefetch={false} className="logo" href="/" aria-label={`${profile.name}, home`}>
              md<span className="logo__dot">.</span>
            </Link>
            <p className="foot-brand__bio">Product designer and HCI graduate student at UNC Chapel Hill, graduating May 2027.</p>
            <div className="foot-brand__acts">
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>Get in touch</a>
            </div>
          </div>
          <nav className="foot-col" aria-label="Site">
            <p className="foot-col__h">Links</p>
            {NAV.map((n) => (
              <Link prefetch={false} key={n.href} href={n.href}>{n.label}</Link>
            ))}
            <a href="https://maxdahal.github.io/uxlabs/" target="_blank" rel="noopener noreferrer">uxlabs<span className="sr-only"> (opens in a new tab)</span></a>
            <a href={profile.resume} target="_blank" rel="noopener">Resume (PDF)</a>
            <a href="#contact" aria-haspopup="dialog">Contact</a>
          </nav>
          <nav className="foot-col" aria-label="Elsewhere">
            <p className="foot-col__h">Socials</p>
            <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={profile.dribbble} target="_blank" rel="noopener">Dribbble</a>
            <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
          </nav>
          <div className="foot-col">
            <p className="foot-col__h">Info</p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>Chapel Hill, NC</span>
            <span>Open to relocate (US)</span>
          </div>
        </div>
        <div className="foot-bottom">
          <p className="foot-copy">© 2026 Manahari Dahal · <a href="#main">Back to top</a></p>
        </div>
      </div>
    </footer>
  );
}
