"use client";

/* Esri, "Four clear regions": a component page drawn as a wireframe, split
   into its four numbered regions. Pick a region in the list (or on the page)
   to light it. Schematic: the boxes show order and share, not exact sizes. */
import { useState } from "react";
import type { Block } from "@/content/types";

type B = Extract<Block, { type: "anatomy" }>;

export function Anatomy({ b }: { b: B }) {
  const [on, setOn] = useState(0);
  const cls = (i: number) => `anat__r anat__r--${i}${on === i ? " is-on" : ""}`;
  return (
    <figure className="viz anat">
      <div className="anat__stage">
        <div className="anat__page" aria-hidden="true">
          {b.items.map((_, i) => (
            <div key={i} className={cls(i)} onMouseEnter={() => setOn(i)}>
              <span className="anat__n">{i + 1}</span>
              {i === 0 ? <><i className="w40" /><i className="w70 thin" /><div className="anat__preview"><i className="btn" /><i className="btn ghost" /></div></> : null}
              {i === 1 ? <div className="anat__dd"><div><em className="ok">Do</em><i /></div><div><em className="no">Don’t</em><i /></div></div> : null}
              {i === 2 ? <div className="anat__table">{[0, 1, 2, 3].map((r) => <span key={r}><i className="w30" /><i className="w50 thin" /></span>)}</div> : null}
              {i === 3 ? <div className="anat__code"><i className="w60" /><i className="w40" /><i className="w50" /></div> : null}
            </div>
          ))}
        </div>
        <ol className="anat__list" aria-label={b.label}>
          {b.items.map((x, i) => (
            <li key={x.term}>
              <button type="button" aria-pressed={on === i} onClick={() => setOn(i)} onFocus={() => setOn(i)}>
                <span className="anat__n" aria-hidden="true">{i + 1}</span>
                <b>{x.term}</b>
              </button>
              {on === i ? <p>{x.text}</p> : null}
            </li>
          ))}
        </ol>
      </div>
      <figcaption>Schematic of one component page. Pick a region to see what it holds.</figcaption>
    </figure>
  );
}
