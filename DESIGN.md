# DESIGN.md: Design Handoff Spec

> **Dec 6, 2026 update (owner's call):** the site uses the shared **Apple HIG** design system (`~/Desktop/Projects/design-system`) shared across all four projects (Personal website, StudyRoom website, StudyRoom extension, and Thinkaloud Kit). Font: native **SF Pro** on Apple devices with **Manrope** fallback, strictly two weights (**500** default, **600** headings/controls/bold; no thin 400 or heavy 700/800) with a **14px** minimum text size. Colors: Apple System Blue (`#0071E3` / `#0066CC` light, `#0071E3` actions / `#4DA3FF` links dark), `#FFFFFF` light canvas + `#F5F5F7` grouped cards, `#1C1C1E` dark canvas + `#262629` cards, and `#000000` dark hero/footer stages. Shapes: `12px` squircle cards with subtle hairlines, `9px` rounded-rect buttons (`999px` capsule on hero CTA), `8px` chips and TOC highlights, `14px` dialogs, and clean `md.` wordmark. See `TYPE SYSTEM` and `APPLE HIG LAYER` in `app/globals.css`. The redline annotation vocabulary and product sandboxes are unchanged. Older notes below are history where they conflict.

The portfolio is a handoff document: daylight spec paper, ink type, Himalayan blue for action, and rhododendron crimson reserved for annotation. Both colours come from Nepal, and the footer says so. Every page reads like a design spec a developer would trust. The work leads; the chrome recedes.

## Thesis
- The first viewport pairs the headline with the Surgical Console editor in a redline Frame, linking to the study. The playable arm panel lives inside that study, where it shows the sketches being tested; the KU color sandbox lives in the KU study.
- Annotation is the only ornament. If a mark doesn't point at a decision, it doesn't ship.

## Colors (generated: `scripts/tokens.mjs` → `styles/tokens.css`)
- Strategy (impeccable colorize): cool-neutral temperature; paper and ink carry the page; colour is low-dose and every colour has one job. Both hues come from the owner's own story (Manahari is originally from Nepal), chosen by the owner over surgical green, blueprint blue and graphite. Built with the color-palette skill, one 11-shade scale per role. A footer colophon on every page names the source: "Colors from home: Himalayan blue and rhododendron, Nepal’s national flower." with a dot of each source hue; the same dots (`NepalDots` in `components/Shell.tsx`) follow "Nepal" in the About section's journey.
- Himalayan blue #003893 (the blue of Nepal's flag): buttons, links, focus, text selection, the rail tint. Light: the seed with off-white text 9.9:1, hover #002766, tints #E3EDFC. Dark: #1462EC with off-white text 4.9:1 (3.4:1 against the page), hover #005EF5, links #86B2F9 (8.3:1), tints #001433.
- Rhododendron #DC143C (crimson, Nepal's national flower): the redline, annotation only. #E0153D light (off-white text), #EB5270 dark.
- Uses colours, never the flag's shape or emblems.
- No pure white or black anywhere (color-palette skill). The light page is a warm off-white #F3F0E8 (owner's ask, Nov 2026), with paper #FAF8F3 for cards and popovers, muted #E9E5DB and border #DAD5C9 to match; light-mode annotation text uses redline-600 to keep AA on it. Text on dark or colour is neutral-50 #F6F7F8; the darkest ink is neutral-950 #15171E. Shadows and scrims are tinted with that ink (`rgb(21 23 30 / a)`), highlights with neutral-50 (`rgb(246 247 248 / a)`). Exceptions, on purpose: `#000` inside `mask-image` (masks read alpha only), and KU's own brand White in the KU sandbox, which is a real brand value. Destructive red is #D42222 so off-white text passes.
- The stage (hero, case cards) is the ink neutral #15171E in both themes. Its action is a paper pill with ink text; blue-300 #86B2F9 shows only in the arrow chip, the focus ring and the Resume underline on hover, so the hero never reads as one bright accent on black.
- Browser surfaces: selection is the green tint, the caret and form controls take the action green, the scrollbar is a muted ink thumb.
| Role | Light | Dark | Rule |
|---|---|---|---|
| background | #F3F0E8 | #15171E | warm spec paper |
| foreground | #15171E | #F6F7F8 | ink |
| card | paper #FAF8F3 | #2A2F3C | raised surfaces only |
| primary | Himalayan blue #003893 | #1462EC (off-white text) | actions and links only |
| muted-foreground | #545D78 | #B5BAC9 | captions, meta |
| border | #D9DCE3 | #383F51 | hairlines |
| redline (rhododendron) | #E0153D | #EB5270 | annotations only: frames, pins, the "Now" marker, bullets, struck "Replaced" text |

- Light is the default scene (an office, daytime review); dark follows the system or the toggle, stored as `theme` in localStorage.
- Case-study accents (#13B3B9, #0051BA, #4B9CD3, #FF5200, #007AC2) appear only inside their own imagery, and as the tint of each study's panel on the homepage.
- Console colors live in `.armkit`. They are real product values, not theme tokens: arms #b9a4ff, #e3c48f, #1f5f4a, #f49ac9. Severity: running #2e9e5b, warning #e0a93b, error #d93a2b, inactive #8a8f98.
- Gate: `npm run build` runs `scripts/check-contrast.mjs` first. Every token pair must pass AA in both modes.

## Typography (typeset, Nov 27, 2026: one system, replaces every earlier type note)
- One family: **Inclusive Sans** via `next/font/google`, weights 400/500/600/700. Chosen by the owner on Nov 28, 2026: Geist was flagged as overused, and Atkinson Hyperlegible Next (the earlier pick) has no fallback metrics in Next.js, so it shifted text on load. Inclusive Sans keeps the brief's legibility goal (distinct I/l/1, 0/O) in every weight the site uses. No monospace (it was costume); tabular figures align numbers; real code keeps a system mono.
- Five roles, tokens named by job (`--type-*` in the TYPE SYSTEM block at the end of `app/globals.css`, the only place type is set):
  - display `clamp(2.25rem…3.25rem)` / 1.1 / −0.025em / 500: hero headline only
  - title `clamp(1.5rem…1.875rem)` / 1.2 / −0.02em / 500: h1, h2, section and case titles, big numbers, footer email
  - heading `clamp(1.125rem…1.25rem)` / 1.35 / −0.01em / 500: h3, project and card titles, wordmark
  - body 1rem / 1.68 / 0 / 400: prose, lists, nav and buttons (500); run-in labels and bold at 600
  - meta 0.8125rem / 1.4 / +0.01em / 400, muted ink: dates, labels, captions, caveats, chips and pins (500)
- No 700+. Hierarchy comes from size, tight heading leading, relaxed body leading and ink vs muted ink. Labels are sentence case (no uppercase kickers; the case-study eyebrow became an "All projects" back link).
- Measure 35rem (~70 characters; `ch` overstates Atkinson's width). Headings `text-wrap: balance`, prose `pretty`.
- Case studies (owner's call, Nov 27, matched to the reference): the page spans most of the window, a sidebar of `clamp(220px, 18vw, 260px)` then one column that fills the rest, with text running its full width. Title 2rem/700, section headings 1.625rem/700, sub-sections 1.1875rem/600, lead 1.125rem. These are the only 700s on the site.
- Sandboxes (`.kusb`, `.armkit`, `.console`, `.carm`) imitate other products and keep their own type.

## Vocabulary (components)
- **Frame** (`components/Frame.tsx`): 1.5px redline outline, 6px offset, four square handles, a name tag top-left and an optional size tag bottom-right. It wraps framed figures and the portrait. On the work index it appears only on hover or focus.
- **Pin** (`.pin`): a 26px magenta disc with a number. It marks a decision in sequence, never as decoration. The `i` pin marks a caveat.
- **Spec table** (`.spec`): label and value in a dl, with an ink top rule and hairline rows.
- **Decision log** (`.decision`): a pin, then the title and reason, then a "Replaced" column with struck-through redline text.
- **Versions** (`.version`): dashed cards. The chosen one gets a solid redline border.
- **Readouts**: 3 metrics under an ink rule. A caveat always follows them.

## Layout
- 1280 max width, gutter `clamp(16px, 4vw, 48px)`. The hero is left-aligned: the v1 badge, the v1 headline (name and roles in full weight, joining words muted), "See case studies" and "Resume", then the full-width annotated console. The console starts in the first screen at 1440x900 and links to the Surgical Console study (pointer only; the caption link is the accessible one).
- Home order: hero, case studies, artwork, experience. The page ends on the timeline and the footer email.
- Experience (`components/Timeline.tsx`): horizontal, one row per role on a shared 2021 to 2027 axis (cobalt work, redline research, grey education, dashed for time to come), one Now line. Under 860px the axis sticks under the header.
- Case study (`app/work/[slug]/page.tsx`, content generated from v1 into `content/cases.ts`): header (v1 problem, my part, outcome numbers, caveat, facts), cover, then v1's acts (The setup, Trade-offs, Resolution and impact...) each holding its parts. Acts are 160 to 240px apart, parts 96 to 144px; body text 16px at 1.75 line height, 62ch. Outcomes have their own band under the cover: the numbers large in a row under an ink rule, the caveat below. The sticky rail is navigation only; the section being read gets a bold label over a tint of the action color that fades out to the right (and fades in as it moves), ("On this page"): one track runs down the left, stepping in to the open act's parts and back out with an S-bend; it is lit from a start dot down to the part being read, and sections already read stay in ink while the rest are muted. Under 960px the rail becomes a sticky bar of acts; the open act gets a bold ink label over a straight 2px redline underline (the owner prefers it to the band, Nov 2026), and the bar scrolls it to the centre. A tapped act stays lit while the page glides to it.
- Header (`components/Shell.tsx`): a full-width sticky bar on the 1280 page grid: "md." left; Work, About, Artwork, the "For recruiters" pill and a round theme toggle right. Clear at the top of the page; frosted with a hairline once scrolled (`data-scrolled`). The current page gets ink text and a short ink rule under it. On the homepage, Work and About track the section being read the same way (`components/NavSpy.tsx`, `aria-current="location"`, no weight change so the links never shift); a tapped link lights at once. Under 640px: wordmark, recruiter pill, theme and v1's "Open menu" button; the links open as 48px rows in a panel under the bar.

## Copy
- Copy source (from Nov 2026): Gemini's content spec, fact-checked claim by claim with the owner (the fact-check sheet's answers). Only owner-confirmed facts ship; everything else keeps the earlier v1 wording. Rules: first person, past tense for finished work, no em dashes, no AI clichés. Before that, the rule was: every visible word on every page comes from the published v1 site, word for word: homepage (with its About, Experience and Artwork sections), header, footer, the For recruiters dialog, case studies, 404, metadata. Do not invent copy. The one addition is the Graduate Research Assistant row, which Manahari supplied. The arm panel and KU sandbox labels also use v1's own sandbox wording (`public/js/arm-sandbox.js`, `ku.js`). The only non-v1 text: image alt text, the owner's own facts, and the footer colour colophon and the artwork "keep scrolling" hint, both asked for by the owner. Check with the word audit (every visible segment vs. manaharidahal.me plus the v1 source) before shipping.

## Depth
- One glow on the page: blue light pooling under the hero console (`--glow-a`). Shadows elsewhere are neutral.
- A 48px measurement grid fades out behind the hero (a spec surface behind a redlined screen).
- Buttons are pills with a top highlight and a neutral lift; hover lifts 2px.
- All depth tokens are redefined for dark mode.

## Motion
- Theme switch: the new theme pours out of the toggle as a wobbling blob (View Transition, clip-path polygon baked per frame, 1.4s ease-in-out-cubic, wobble fades as it covers). No View Transitions: 600ms colour cross-fade. Reduced motion: instant.
- Engine: GSAP 3.15 ScrollTrigger (pinned version). No ScrollSmoother: native scroll stays, so jump links and focus work. Every effect sits inside `gsap.matchMedia()` under `prefers-reduced-motion: no-preference`; with reduced motion or no JS, all content is visible and static.
- Scroll reveals (`components/ScrollFx.tsx`, one list of selectors): section heads and case-study blocks rise 36px and fade in once, `expo.out`, 0.9s, staggered in batches. Experience bars grow from their start date, staggered, and the Now line drops in. Reveals use opacity, never visibility, so content stays in the accessibility tree.
- Arm panel: pins drop in (420ms, `cubic-bezier(0.16,1,0.3,1)`) when the visitor switches designs.
- Small touches, shared with SDIS Atlas and all off with reduced motion:
  - **Press squash.** Buttons shrink to 96% while pressed and spring back (`--ease-spring`).
  - **Rail glide.** On a case study's wide rail, one band slides to the part being read instead of fading in on each row (`components/Toc.tsx`, `--ease-glide`).
  - **Origin-aware.** The section list grows from its button, and the contact dialog grows out of the link that opened it. On phones the dialog still rises as a sheet.
  - **Copied pop.** "Email copied" pops its tick in.
- In-page jumps are scrolled by `components/HashScroll.tsx` (header offset, focus moves to the target), not CSS smooth scrolling. `prefers-reduced-motion` makes jumps instant and removes the pin drop and every GSAP effect.

## Signature interactions
`components/KuSandbox.tsx`: the KU color sandbox, Storybook-style. Presets (Use/Avoid), a live Brand Center preview with the Fire holding box, and Controls / Accessibility (WCAG 4.5, 3, 7) / Code tabs with arrow-key navigation. KU colors appear only inside it.

`components/ArmPanel.tsx`:
- Tabs Before / A / B / C / A+C, with keys 1 to 5.
- Click an arm to cycle its state.
- A 1-second glance test asks "Which arm needs help?" and reports right or wrong plus the time.
- NDA: names masked, screens redrawn. The design rules match the v1 sandbox.

## Bans (craft floor)
- No eyebrow labels, gradient text, identical card grids, thick side-border accents, offset shadows, emoji icons or mono-as-costume.
- Copy: sentence case, no invented facts, metrics or quotes.

## Accessibility
- WCAG 2.1 AA: themed `::selection`, 2px ring focus with 3px offset, skip link, 40–48px targets, aria-pressed tabs, live regions for panel notes and glance results, and a dialog lightbox with arrow keys.
- Lighthouse on the production build: 95+ in all four categories (home, case study, about).

## Case-study rules (critique pass, Nov 2026)
- Wordmark is "md." with the dot in redline; the favicon and touch icon are the same mark on ink.
- Header contract: every study has a problem (≤2 sentences), a one-sentence part, readouts and a caveat that states limits, never a claim.
- Decisions render as `decisions` (with "Instead of" split out), tried versions as `versions` (kept one marked), heuristic reviews as `checks`. Plain `pairs` are for definitions only.
- Parts with no image and little text sit closer together (`case-section--short`); a short text beside a tall image stacks (`split--stack`).
- Captions render only when they have text. Every study ends with Resume and Get in touch before More projects.
- Phones: the sticky bar shows acts only; the cover and the outcome band sit above the spec.
- Content edits on top of the v1 text live in the converter's edits.py; v1 wording stays word for word except the owner-approved rewordings.

## Home stage (Nov 2026, replaces the annotated console hero and the work index)
- Hero (`components/HeroStage.tsx`): on a dark stage (`--stage` #0E1015, fixed in both themes): the availability line, a two-tone headline ("Hi, I’m Manahari." 700 in ink; the role line 650 in a quieter grey, `--stage-mute` #9AA1B8 at 6.96:1, greyer than the paragraph's #C9CEDB but heavier so it reads as the subheading), the first sentence of the v1 lede, and two actions. Behind, right of the text: 12 cards (9 artworks, plus the KU tower, Asian’s and the console cover, as 520–640px JPEG thumbs) drift toward the viewer from a vanishing point (CSS 3D, perspective 900px, 30s loop, staggered), fading in far away and out as they pass; a mask keeps them off the text. Paused off screen; still under reduced motion. Under 900px the field sits above the text.
- Case studies (`components/WorkIndex.tsx`): a header row with a hairline under it (v1 heading and subline on the left; a "01 / 04" counter, previous/next arrows and a four-step bar on the right) over a full-width accordion of tall image panels. One panel is open with title, role, outcome and "View project"; the rest are numbered strips with the title running up them. Hover, focus or the arrows open a panel (700ms flex, expo-out); clicking opens the study. Under 960px the panels stack as rows, the open one tall.

## Dev setup
- Tailwind runs as a PostCSS plugin (`postcss.config.mjs`), so CSS edits reach `npm run dev` live. Dev writes to `.next-dev`, builds to `.next`, so a build never clobbers a running dev server.

## Site structure
- One homepage carries everything except the case studies: hero, Case studies, About, Artwork. About is a short section (heading, one line, a button) that opens a native modal `<dialog>` (`components/AboutSection.tsx`, also `#about-me`) holding the four About tabs in one column and, under them, the Experience timeline. Header nav: Work, About, Contact (mailto), plus For recruiters; Artwork is in the footer nav only.
- Texture: a static film grain (tiled SVG noise, `--grain`) on a fixed `body::after` layer and on each dialog, opacity 5% light / 7% dark.
- Links: every text link is underlined (Tailwind's reset removes it, so `a` sets it back); buttons, cards, nav, logo and the TOC opt out. `/about`, `/artwork` and `/recruiter` redirect to `/#about`, `/#artwork` and `/#recruiter` (vercel.json).
- About (`components/AboutSection.tsx`): portrait and the three numbers beside four ARIA tabs named with v1's section titles (About me, My journey so far, Skills & expertise, Research & recognition). Each tab has an icon; the open one is filled primary blue. The journey is a route map: five stops on one line that fills blue up to the chosen stop (Nepal's dot in the flag's two colours), with that stop's story in a card below; newest stop chosen first. Research rows carry status badges (In progress blue, Accepted green, Presented crimson; all AA on their tints in both themes); awards are cards with a medal, the Michael Hooker Fellow card featured in primary blue. Phones: tabs become a 2 × 2 grid and stop dates move into the card.
- Experience (`components/Timeline.tsx`): a key (Work, Research, Education) with the same colour as a dot on each label; shaded year bands with each year label centred over its band; pointing at a row dims the others; a Now line. Below 860px it becomes a vertical rail of coloured dots.
- Artwork (`components/DollyStage.tsx`): a dolly shot through all ten pieces. The section is pinned and the page scroll moves the camera down a corridor of pieces (CSS 3D, no WebGL), alternating left and right; "Keep scrolling to see all the artwork" (owner-requested copy) is a frosted pill under the heading, over the pieces, fading at the last one; a counter and progress bar sit underneath. Only the piece in focus takes clicks; any piece opens the lightbox; tabbing to a piece moves the camera to it. Reduced motion gets the masonry grid.
- For recruiters (`components/RecruiterDialog.tsx`): a native modal `<dialog>` from the header button on every page; also opens from `#recruiter`. A bottom sheet on phones. Education shows GPA as a green tag (B.S. GPA 3.9) and, for the M.S., a grey "No GPA" tag with the reason, since UNC Chapel Hill's graduate school doesn't use GPAs (owner-supplied fact). Experience shows green tags for time in each role and a solid green total (green so they stand out from the blue and ink in both themes) ("2 yrs 11 mos", LinkedIn style, owner-requested): whole months with start and end included; the total counts overlapping months once; "Present" runs to the visitor's current month.

## Section breaks, the KU way (Nov 2026)
Taken from brand.ku.edu and ku.edu: a line is a signal, not a separator.
- One chunky Lake-blue bar (64 × 7px, `--lake` #2767FF, #5A8CFF dark) sits above each part heading. That is the only accent line.
- Mini titles, term/text sets and takeaways are separated by space and type weight, never by rules. Bullets are small Lake dots.
- A whole section is set apart by a colour band: Takeaways sit on Steam (`--steam` #E7ECF2, #232835 dark).
- Hairlines stay only where they hold structure: table rows (spec, decisions, checks), the vertical stat dividers, and one line above each study's last actions.

## Home case list (Nov 2026)
Alternating text and image, the same reading flow as the studies themselves. One row per study, in order (Luna, KU Brand, Luminary, Asian's, Esri): a 3:2 cover (7 parts) beside the text (5 parts), the sides swapping on every other row. The text: years in muted text, the title in display type (24 to 34px), the study's one-line `short` description in muted body text, and a round arrow chip. The title is the link and stretches over the whole row (`::after`), so the row clicks through and assistive tech hears only the title; hover zooms the cover a touch, underlines the title and fills the arrow, which turns 45 degrees. Drawn covers (Luminary, Esri) are shown whole on a faint card. Each row is its own panel: 24px radius, 18 to 36px padding, tinted with the study's own accent (Luna #13B3B9, KU #0051BA, Luminary #4B9CD3, Asian's #FF5200, Esri #007AC2) mixed into the page at 9% in light and 13% in dark, a step deeper on hover; the cover floats inside with a 14px radius and a soft ink shadow. Panels sit 20 to 32px apart. This is the only place a study's accent appears outside the study. Under 860px each row stacks, cover first.

## Case study reading flow (Nov 2026)
- Story rows: a part with text and exactly one picture puts text on one side and the picture on the other, swapping sides part by part down the page. The picture stays pinned while its text scrolls. Parts with several pictures, sandboxes, versions or check tables stay in one column. Under 860px rows stack, text first.
- Term/text sets (pairs, takeaways) read down one column, term on the left and its text on the right, never two or three columns across.

## Phone menu (Nov 2026)
Under 640px the menu button opens a full-screen sheet below the header bar: Work, About and Artwork in large display type; at the foot, a Steam panel with the availability status, Resume (primary) and LinkedIn buttons, and the email address. The page behind it can't scroll. A link, a tap outside, Escape, or growing past the phone layout closes it; in-page links close it before measuring the jump.

## Hiring pass (Nov 26, 2026)
- Hero (display-first, owner asked for Framer/Webflow-style type): the h1 is one big two-tone claim, "I design software people can trust" in ink and "when mistakes cost a lot." in `--stage-mute`, up to 84px, three lines at 1440. One short sub at up to 24px: name, role, Karl Storz, KU and Esri. The M.S. lives in Experience and the recruiter dialog. Under the actions, three proof numbers (`.hproof`), each linking to its study with its limit in small text. The hero is no longer full-height.
- Homepage order: hero, Selected work (Luna, KU Brand, Esri), an "Also" list (Luminary: in development, no screens or outcome yet), How I work (`components/HomeSections.tsx`, three claims each tied to a study), Experience (on the page, from `ENTRIES` in `Timeline.tsx`), About, Artwork.
- Work cards read Problem, Role, Impact (`glance.problem`). Domain stays in the data but isn't shown.
- Case studies can use a `flow` block: numbered states in a row (pins), a vertical rail under 1100px. Luna has "My role" (TL;DR) and "Annotation flow" (Design), both built only from facts already in the study.
- Accent: teal #006D6A (owner's pick, Nov 26 2026; tried marigold, rhododendron and terminal green #4EBA65 first). Tokens `--color-green-text` #006D6A on paper (5.4:1) and `--color-green` #3DB3AE, the same hue brighter, on the dark stage and in dark mode (7.0:1; #006D6A is only 2.9:1 there). Scale `--color-green-*` from #006D6A. Used sparingly, as marks: the second half of the hero claim, the proof numbers, the hero arrow chip and status dot, a dot ending each section heading, the study cards' small labels, the How I work rules and arrows, focus rings, the case studies' bars and bullets. The token keeps the name `green`.
- Experience: no links (the studies sit just above). Work and Education each open on a small muted label over an ink rule, so their tops align; roles use one subgrid so org, title and dates line up in columns. How I work links are short ink labels with a flower arrow, not underlined sentences.

## Buttons and links, one system (Nov 26, 2026, owner's pick)
- Every main button is a sky pill, #00B0FF (owner's pick, Nov 26 2026, after ink and rhododendron, which read too red), with ink text in every theme (7.4:1; off-white would fail at 2.3:1). Hover: sky-500 #00A7F5 on paper, sky-400 #42C0FA in dark mode and on the stage. The hero pill uses the same via `--stage-accent`. Secondary actions are ink outlines (`.btn--line`). Scale `--color-sky-*`.
- Text links are ink and underlined (`--color-link` = foreground). Focus rings, text selection on the stage, tints (`accent`, `secondary`) and the case studies' Lake bars and bullets are terminal green; green is the only accent colour on the site.
- Himalayan blue is retired from the UI. It survives only in Nepal's flag dot on the About route and the blue "In progress" status badge, where the colour carries meaning. The footer line now names only the rhododendron, with one dot.

## Two themes: Natural paper & forest / Rich evergreen (Nov 27, 2026, owner's brief)
Replaces every earlier colour note above where they conflict (Himalayan blue, the ink stage, sky buttons, teal and terminal green). Layout and components unchanged.
- Light: background #EEEDE2, card #F8F7F0, text #263326, secondary text #626958, accent and buttons #435B3D with #FFFFFF text (7.5:1), hover #344A30, borders #D5D6C8. Muted surface #E8E7DC, tint #E1E5D6, input outline #7D8473 (3.3:1).
- Dark: background #101D16, card #192A20, text #F8F5EA, secondary text #D0D5C9, accent and buttons #B6D77A with #101D16 text (10.7:1), hover #C6E58F, borders #344A36. Tint #2B3D28, input outline #8A9A86.
- One accent per theme: buttons, links, focus rings, the highlight marks (`--color-green` / `--color-green-text`), the case studies' bars and bullets, tints. The hero stage and footer are the evergreen #101D16 in both themes, with the dark-theme accent #B6D77A on them; stage soft text #D0D5C9, mute #A9B3A2.
- Shadows are tinted evergreen `rgb(16 29 22 / a)`, highlights cream `rgb(248 245 234 / a)`.
- Texture: light is a warm paper grain (coarse fractal noise, stretched slightly like fibre, tinted toward the forest ink, 7%); dark is a fine cream noise at 3.5%.
- Kept on purpose: rhododendron for the case studies' annotation pins, the wordmark dot and the footer line; Nepal's flag dot and the In progress badge; the console and KU sandbox colours, which are real product values.
