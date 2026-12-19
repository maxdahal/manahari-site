# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js 16 (App Router, static export to `out/`), React 19, TypeScript, Tailwind CSS 4 via `@tailwindcss/turbopack`. Deploys to Vercel. Chosen by the user over static HTML and over rebuilding v1 in place.

## Users
Hiring managers, design leads and recruiters at product companies (broadly, not one industry) who are filling UX engineer or product designer roles. They arrive from a resume, LinkedIn or an application, usually skim for under two minutes, and decide whether to book an interview. Design leads go deeper into one case study; recruiters need role, availability, education and a resume fast.

## Product Purpose
Get Manahari Dahal hired as a UX engineer or product designer. Success: a visitor understands the role, sees proof of design and engineering skill within seconds, and takes a next step (opens a case study, downloads the resume, or emails).

## Positioning
Manahari both designs and builds. The portfolio itself is evidence: real, working pieces of the work (the Surgical Console arm-identity panel) run on the page instead of static screenshots.

## Operating Context
- Visited on desktop during hiring review, and on phones from LinkedIn.
- Often opened next to a resume or an applicant tracking system.
- Design leads may share a case-study link with their team.

## Capabilities and Constraints
- Pages: home (with a short About section that opens the full About and Experience in a dialog, and Artwork) and case studies. Homepage grid (Nov 2026): Surgical Console, KU Brand, Esri Calcite, Luminary, each card with a Role / Domain / Impact strip. Asian's stays live at /work/asians but is off the homepage and out of "More projects". Header nav: Work, About, Contact; Resume stays in the hero, the For recruiters dialog, the phone menu and the footer. Artwork is linked from the footer only. The recruiter summary is a dialog available from every page.
- Static export only: no server, forms or analytics backend.
- Luna Surgical Console is under NDA. The owner approved naming Luna and Karl Storz; screens stay redrawn, arm colors are stand-ins (lavender, sand, pine, pink), and clinical data is hidden. Don't say how the project ended; talk only about the owner's work.
- Luminary (App Team Carolina) is in development and under NDA: show only our own low-fi greyscale wireframes (`public/images/luminary-*.svg`, made by a script), always captioned as illustrations. The prototype can't be shown; offer a walkthrough on a call.

## Brand Commitments
- Name: Manahari Dahal. Title: Product Designer, framed as "product designer with frontend engineering depth" (owner's choice, Nov 2026). Avoid slash titles and "designer who can code".
- Voice: crisp and executive. Impact first, short sentences, minimal story, built for skimming. Numbers always keep their honest caveats.
- Colors: Himalayan blue `#003893` for action and rhododendron crimson `#DC143C` for annotation, on ink `#191C24` neutrals. Both come from Nepal, where Manahari is from; a footer line says so. The homepage accent is teal #006D6A (first terminal green #4EBA65) (owner's pick, Nov 26 2026, after marigold and rhododendron), used sparingly; it never fills a button. It isn't from Nepal. Buttons went ink and Himalayan blue left the UI (Nov 26 2026), so the footer line now names only the rhododendron. Chosen by the owner after an impeccable colorize pass (Nov 2026); generated with the color-palette skill into `styles/tokens.css`.

## Evidence on Hand
- Case-study text and images from v1: `../manahari-site/src/app/(case*)/work/*/page.tsx`, `../manahari-site/public/assets/images/`.
- Metrics, with required caveats:
  - Surgical Console: >50% less task-completion time (exploratory usability tests of a prototype, pre-launch), 30+ workflow screens, 100+ Figma components, 6 of 10 heuristic issues fixed. The >50% is case-setup time, old screen vs. redesign: the old setup was many clicks run one step after another; the redesign lets nurse, surgeon and authentication set up at the same time. Research: official UX documentation and interviews with ~20 people incl. clinical supervisor and design mentor. The mentor owned the original design system; Manahari made the new screens, flows and prototypes (owner, Nov 26 2026).
  - KU Brand: +30% traffic across ku.edu after launch (a team result of the campus rebrand, not Manahari's alone). KU sites draw 100,000+ visitors and ku.edu serves 50,000+ people. Manahari designed and built 100+ KU pages and sites, and co-owned the brand site's layout and design with one other developer (owner, Nov 26 & Dec 18 2026).
  - Luminary: 50+ student usability sessions, including 30+ students with mobility impairments (owner, Dec 18 2026).
  - Asian's: ~50 surveyed, 10+ guests tested. The restaurant closed before build, so 0 orders were measured.
  - Esri Calcite: 50%+ improvement in content discoverability (A/B tests timing how long people took to find content, old docs vs. the new design), 20+ designers and developers served.
- Resume: `public/resume.pdf`. Artwork: 10 pieces. Portrait: `index-01` in v1.
- Profile: M.S. Information Science (HCI), UNC Chapel Hill, fall 2025 to May 2027 (expected). B.S. Computer Science, BYU-Idaho, 2022. Associate's, University of Louisiana at Monroe, 2018. Michael Hooker Fellow. ASIS&T poster accepted.
- No testimonials or quotes from managers exist. Do not invent any.

## Product Principles
1. Show, then tell: a working artifact beats a description of one.
2. Impact first: every case study leads with problem, role and outcome in one screen.
3. Honest numbers: every metric carries its source and limits.
4. Every page has a next step: case study, resume or email.

## Accessibility & Inclusion
WCAG 2.1 AA in both light and dark themes (contrast pairs enforced by `scripts/check-contrast.mjs`), keyboard-operable interactive pieces, reduced motion respected, real alt text.
