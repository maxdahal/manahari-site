"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { headerOffset } from "./HashScroll";

/* play: the part holds a sandbox people can try */
type Part = { id: string; title: string; play?: boolean };
type Act = { id: string; title: string; parts: Part[] };
type Item = { id: string; title: string; level: 0 | 1; play?: boolean; tryId?: string };

/* The sticky rail. One track runs down the left of the study's acts and the
   parts of the act being read; it steps in and out with an S-bend wherever the
   level changes. The track is lit from the start down to the part being read,
   and the sections already read stay bright. Under 960px it becomes a bar of
   acts under the header. */
const X = [5, 21]; // track x per level
const BEND = 12; // vertical room an S-bend takes

export function Toc({ acts }: { acts: Act[] }) {
  const ids = acts.flatMap((a) => [a.id, ...a.parts.map((p) => p.id)]);
  const [active, setActive] = useState(ids[0]);
  const listRef = useRef<HTMLOListElement>(null);
  const [geo, setGeo] = useState<{ d: string; h: number; lit: number }>({ d: "", h: 0, lit: 0 });
  /* the highlight band: one element that glides to the item being read (pill glide) */
  const [band, setBand] = useState<{ y: number; h: number; x: number; w: number } | null>(null);
  const [bandLive, setBandLive] = useState(false);

  useEffect(() => {
    let frame = 0;
    /* a tapped link holds the highlight while the page glides to it, so it
       doesn't hop through every section in between */
    let target: string | null = null;
    let settle = 0;
    const release = () => { target = null; clearTimeout(settle); update(); };
    const onJump = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (!id || !ids.includes(id)) return;
      target = id;
      setActive(id);
      clearTimeout(settle);
      settle = window.setTimeout(release, 1500); // fallback where scrollend never fires
    };
    const update = () => {
      frame = 0;
      if (target) return;
      const line = headerOffset() + 36;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = ids[ids.length - 1];
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onSettle = () => { if (target) release(); };
    // the reader taking over mid-glide hands the highlight back to the scroll position
    const onTakeOver = () => { if (target) release(); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("site:jump", onJump);
    window.addEventListener("scrollend", onSettle);
    window.addEventListener("wheel", onTakeOver, { passive: true });
    window.addEventListener("touchstart", onTakeOver, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("site:jump", onJump);
      window.removeEventListener("scrollend", onSettle);
      window.removeEventListener("wheel", onTakeOver);
      window.removeEventListener("touchstart", onTakeOver);
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
    // ids is derived from acts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acts]);

  const openAct = acts.find((a) => a.id === active || a.parts.some((p) => p.id === active))?.id;
  const items: Item[] = acts.flatMap((a) => [
    /* an act with a sandbox carries a "Try it" link to it, so it shows before the act is open */
    { id: a.id, title: a.title, level: 0 as const, tryId: a.parts.find((p) => p.play)?.id },
    ...(a.id === openAct && a.parts.length > 1 ? a.parts.map((p) => ({ id: p.id, title: p.title, level: 1 as const, play: p.play })) : []),
  ]);
  const singlePartActs = new Set(acts.filter((a) => a.parts.length <= 1).map((a) => a.id));
  const order = ids.indexOf(active);
  const read = (id: string) => ids.indexOf(id) <= order;

  /* trace the track through the rendered links */
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const links = [...list.querySelectorAll<HTMLAnchorElement>("a[data-level]")];
    // the bar layout (narrow screens) has no track
    if (!links.length || getComputedStyle(list).display === "flex") { setBand(null); return; }
    const base = list.getBoundingClientRect().top;
    let d = "";
    let lit = 0;
    let prev: { x: number; bottom: number } | null = null;
    links.forEach((a) => {
      const r = a.getBoundingClientRect();
      const top = r.top - base + 6;
      const bottom = r.bottom - base - 6;
      const x = X[Number(a.dataset.level)];
      if (!prev) d += `M${x} ${top + 4}`;
      else if (prev.x !== x) {
        const y0 = Math.max(prev.bottom, top - BEND);
        d += ` L${prev.x} ${y0} C${prev.x} ${y0 + BEND / 2} ${x} ${top - BEND / 2} ${x} ${top}`;
      } else d += ` L${x} ${top}`;
      d += ` L${x} ${bottom}`;
      prev = { x, bottom };
      if (a.getAttribute("aria-current") === "true" || a.dataset.read === "true") lit = bottom;
    });
    setGeo({ d, h: list.offsetHeight, lit: Math.max(0, lit) });
    const on = links.find((a) => a.getAttribute("aria-current") === "true");
    if (on) {
      const r = on.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      const inset = on.dataset.level === "1" ? 38 : 22; // where the band starts, as the per-link band did
      setBand({ y: r.top - base, h: r.height, x: r.left - l.left + inset, w: r.width - inset });
    } else setBand(null);
  }, []);

  useLayoutEffect(() => { measure(); }, [measure, openAct, active]);
  // slide only after the band's first placement has painted
  useEffect(() => {
    if (!band || bandLive) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setBandLive(true)));
    return () => cancelAnimationFrame(id);
  }, [band, bandLive]);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [measure]);

  // on the small-screen bar, keep the active act scrolled into view (horizontally only)
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`a[href="#${openAct}"]`);
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const left = link.offsetLeft - list.offsetLeft;
    if (left < list.scrollLeft || left + link.offsetWidth > list.scrollLeft + list.clientWidth) {
      // centre it, so the acts either side stay readable
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      list.scrollTo({ left: Math.max(0, left - (list.clientWidth - link.offsetWidth) / 2), behavior: smooth ? "smooth" : "auto" });
    }
  }, [openAct]);

  // on the desktop rail, keep the active item inside the rail's own scroll box
  useEffect(() => {
    const rail = document.querySelector<HTMLElement>(".toc");
    const link = rail?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!rail || !link || rail.scrollHeight <= rail.clientHeight) return;
    const top = link.getBoundingClientRect().top - rail.getBoundingClientRect().top;
    if (top < 80 || top > rail.clientHeight - 48) rail.scrollTo({ top: rail.scrollTop + top - rail.clientHeight / 2 });
  }, [active]);

  return (
    <nav className="toc" aria-labelledby="toc-h">
      <p className="toc__head" id="toc-h">
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d="M3 5h14M3 10h10M3 15h12" />
        </svg>
        On this page
      </p>
      <div className="toc__body" data-band={band ? (bandLive ? "live" : "placed") : undefined}>
        {band ? (
          <span
            className="toc__band"
            aria-hidden="true"
            style={{ transform: `translate(${band.x}px, ${band.y}px)`, width: band.w, height: band.h }}
          />
        ) : null}
        <svg className="toc__track" width="28" height={geo.h} aria-hidden="true">
          <defs>
            <clipPath id="toc-lit"><rect className="toc__litrect" x="0" y="0" width="28" height={geo.lit} /></clipPath>
          </defs>
          <path className="toc__line" d={geo.d} />
          <path className="toc__line toc__line--lit" d={geo.d} clipPath="url(#toc-lit)" />
          {geo.d ? <circle className="toc__dot" cx={X[0]} cy={10} r="4.5" /> : null}
        </svg>
        <ol className="toc__acts" ref={listRef}>
          {items.map((it) => (
            <li key={it.id} className={[it.level ? "toc__part" : "", it.tryId ? "toc__hasplay" : ""].join(" ").trim() || undefined}>
              <a
                href={`#${it.id}`}
                data-level={it.level}
                data-read={read(it.id) ? "true" : undefined}
                data-open={!it.level && openAct === it.id ? "true" : undefined}
                aria-current={(it.level ? active === it.id : openAct === it.id && (active === it.id || singlePartActs.has(it.id))) ? "true" : undefined}
              >
                {it.title}
                {it.play ? <>{" "}<span className="toc__try toc__try--in" aria-hidden="true">Try it</span></> : null}
              </a>
              {it.tryId && openAct !== it.id ? (
                <a className="toc__try" href={`#${it.tryId}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
                  Try it<span className="sr-only">: interactive sandbox in {it.title}</span>
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
