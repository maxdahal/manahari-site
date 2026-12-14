export type Img = { src: string; alt: string; w: number; h: number };

export type Metric = { value: string; label: string };

export type ProjectIconKind = "arms" | "gallery" | "annotate" | "prototype" | "library" | "plan";

export type Block =
  | { type: "p"; text: string }
  | { type: "lead"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  /* numbered decision pins: the choice, and the pattern it replaced */
  | { type: "decisions"; noReplaced?: boolean; items: { title: string; text: string; instead?: string }[] }
  /* tried versions in order, e.g. V1 to V6 */
  | { type: "versions"; items: { tag: string; title: string; text: string; kept?: boolean }[] }
  | { type: "figure"; img: Img; caption: string; frame?: string }
  /* text beside a picture: breaks up long runs of copy */
  | { type: "split"; text: string; title?: string; img: Img; caption?: string; flip?: boolean }
  | { type: "video"; webm: string; mp4: string; poster: string; w: number; h: number; caption: string; label: string }
  /* more: fold supporting shots behind a disclosure labelled with this text */
  | { type: "gallery"; items: (Img & { caption: string })[]; cols?: 1 | 2 | 3 | 4 | 5; more?: string }
  /* the same screen at each fidelity, left to right */
  | { type: "stages"; rows: { name: string; note: string; items: (Img & { caption: string })[] }[] }
  | { type: "pairs"; items: { term: string; text: string }[] }
  /* project tiles drawn live (icon, name, one line), in place of a picture of them */
  | { type: "projects"; items: { term: string; text: string; icon: ProjectIconKind }[] }
  | { type: "quote"; text: string; by: string }
  | { type: "checks"; items: { tag: string; title: string; text: string; fixed: boolean }[] }
  | { type: "armpanel" }
  /* Text-heavy sections drawn as pictures (Nov 2026). Each holds the section's own words. */
  /* items ranked along one axis, e.g. from what we saw to what we only assumed */
  | { type: "ladder"; label: string; from: string; to: string; items: { term: string; text: string }[] }
  /* two columns side by side: before and after, or could and couldn't */
  | { type: "compare"; tone: "beforeafter" | "limits"; cols: { title: string; items: { term?: string; text: string }[] }[] }
  /* phases that build on each other, e.g. crawl, walk, run */
  | { type: "phases"; items: { tag: string; title: string; text: string }[]; caption?: string }
  /* a time budget: marks along one line from 0 to max seconds */
  | { type: "timebudget"; label: string; max: number; marks: { value: number; term: string; text: string }[]; caption?: string }
  /* survey shares as bars, each with the choice it led to */
  | { type: "bars"; label: string; items: { value: number; term: string; text: string }[] }
  /* a measure cut by at least half: old next to new */
  | { type: "cuts"; before: string; after: string; items: { term: string; text: string }[] }
  /* a site map or card sort: one root, groups and what sits in them */
  | { type: "tree"; root: string; groups: { term: string; items: string[] }[] }
  /* rows of steps in order, e.g. Menu → Cart → Pay */
  | { type: "chain"; rows: { label: string; steps: string[] }[] }
  /* a page split into numbered regions; pick one to light it */
  | { type: "anatomy"; label: string; items: { term: string; text: string }[] }
  /* Asian's: five sketch concepts as small wireframes */
  | { type: "concepts"; kept: string; items: { term: string; text: string }[] }
  /* who owned which part of the work */
  | { type: "owners"; items: { who: string; owned: string[] }[] }
  /* open questions, each still waiting on a test */
  | { type: "todo"; label: string; items: { term: string; text: string }[] }
  /* KU: the palette by role name and token */
  | { type: "kutokens" }
  /* Luminary: route toggles on a schematic campus */
  | { type: "route" }
  /* Luna: the operating room from above, a tab per role */
  | { type: "roleroom" }
  /* Luna: find the arm the old alert names, by number only */
  | { type: "armfinder" }
  /* KU color sandbox: contrast-check any two Brand Center colors */
  | { type: "kusandbox" }
  /* Esri Calcite one-page component docs interactive prototype */
  | { type: "calcitesandbox" }
  /* Luna: interactive parallel case setup & 3-state Start Case prototype */
  | { type: "casesetup" }
  /* Luna: 6-region annotated wireframe & live annotation console prototype */
  | { type: "lunaeditor" }
  /* numbers inside a section: the value, and what it counts */
  | { type: "stats"; items: { term: string; text: string }[] }
  | { type: "link"; text: string; href: string }
  /* a user flow: numbered steps, each a state the user moves through */
  | { type: "flow"; label: string; steps: { title: string; text: string }[] };

export type Section = {
  id: string;
  /* the act this part belongs to, as v1 names it: The setup, Trade-offs ... */
  stage: string;
  title: string;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  /* the page heading when it differs from the card title */
  heading?: string;
  /* one-line card description */
  short: string;
  /* the homepage card's metadata strip: role, domain, impact, readable in seconds */
  glance?: { role: string; domain: string; problem: string; impact: string };
  problem: string;
  part?: string;
  years: string;
  /* the one-line caption under a tile (Dribbble reference, Dec 12 2026): role and kind of work; years come from `years` */
  byline?: { role: string; kind: string };
  /* methods shown as outlined pills on tiles and "More projects" cards */
  tags?: string[];
  /* the case's own accent, used only inside the study */
  accent: string;
  cover: Img;
  /* homepage tile image, when it differs from the cover */
  card?: Img;
  metrics: Metric[];
  caveat: string;
  spec: { label: string; value: string }[];
  sections: Section[];
  takeaways: { title: string; text: string }[];
  note?: string;
  /* buttons under the case header: a sandbox or wireframes on the page (#id), or a live site or prototype */
  actions?: { label: string; href: string; play?: boolean }[];
};
