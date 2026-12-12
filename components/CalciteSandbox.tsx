"use client";

import { useState } from "react";

type Appearance = "solid" | "outline" | "transparent";
type Scale = "s" | "m" | "l";
type Kind = "brand" | "neutral" | "danger";
type Tab = "design" | "code";

const PROPS = [
  { name: "appearance", type: '"solid" | "outline" | "transparent"', note: "Controls fill vs. border treatment; matches Figma Appearance." },
  { name: "kind", type: '"brand" | "neutral" | "danger"', note: "Sets semantic intent (primary, secondary, destructive)." },
  { name: "scale", type: '"s" | "m" | "l"', note: "Adjusts height, padding, and label size together." },
];

/* Interactive rebuild of the one-page Calcite component documentation pattern
   (NDA-safe, generic props). Lets visitors switch variants, read usage rules,
   and copy the matching HTML snippet on one screen instead of clicking across files. */
export function CalciteSandbox() {
  const [tab, setTab] = useState<Tab>("design");
  const [appearance, setAppearance] = useState<Appearance>("solid");
  const [kind, setKind] = useState<Kind>("brand");
  const [scale, setScale] = useState<Scale>("m");
  const [copied, setCopied] = useState(false);

  const snippet = `<calcite-button\n  appearance="${appearance}"\n  kind="${kind}"\n  scale="${scale}"\n>\n  Save layer\n</calcite-button>`;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  return (
    <div className="csb" aria-label="Interactive Calcite one-page docs prototype">
      <div className="csb__top">
        <div className="csb__id">
          <span className="csb__title">Button</span>
          <code className="csb__tag">&lt;calcite-button&gt;</code>
        </div>
        <div className="csb__tabs" role="tablist" aria-label="Documentation view">
          <button type="button" role="tab" aria-selected={tab === "design"} className={tab === "design" ? "is-on" : ""} onClick={() => setTab("design")}>
            Design
          </button>
          <button type="button" role="tab" aria-selected={tab === "code"} className={tab === "code" ? "is-on" : ""} onClick={() => setTab("code")}>
            Code
          </button>
        </div>
      </div>

      <div className="csb__controls">
        <div className="csb__group">
          <span className="csb__label">Appearance</span>
          <div className="csb__pills">
            {(["solid", "outline", "transparent"] as Appearance[]).map((a) => (
              <button key={a} type="button" className={appearance === a ? "is-on" : ""} onClick={() => setAppearance(a)}>{a}</button>
            ))}
          </div>
        </div>
        <div className="csb__group">
          <span className="csb__label">Kind</span>
          <div className="csb__pills">
            {(["brand", "neutral", "danger"] as Kind[]).map((k) => (
              <button key={k} type="button" className={kind === k ? "is-on" : ""} onClick={() => setKind(k)}>{k}</button>
            ))}
          </div>
        </div>
        <div className="csb__group">
          <span className="csb__label">Scale</span>
          <div className="csb__pills">
            {(["s", "m", "l"] as Scale[]).map((s) => (
              <button key={s} type="button" className={scale === s ? "is-on" : ""} onClick={() => setScale(s)}>{s.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="csb__stage">
        <button type="button" className={`csb__preview is-${appearance} is-${kind} is-${scale}`}>
          Save layer
        </button>
      </div>

      {tab === "design" ? (
        <div className="csb__rules">
          <div className="csb__rule csb__rule--do">
            <strong>Do</strong>
            <p>Keep one solid brand button per view so the primary action stands out immediately.</p>
          </div>
          <div className="csb__rule csb__rule--dont">
            <strong>Don’t</strong>
            <p>Place multiple solid primary buttons side by side or mix unrelated button scales in one toolbar.</p>
          </div>
        </div>
      ) : (
        <div className="csb__codewrap">
          <div className="csb__codehead">
            <span>HTML snippet</span>
            <button type="button" className="csb__copy" onClick={copyCode}>{copied ? "Copied" : "Copy"}</button>
          </div>
          <pre className="csb__code"><code>{snippet}</code></pre>
          <dl className="csb__props">
            {PROPS.map((p) => (
              <div key={p.name}>
                <dt><code>{p.name}</code></dt>
                <dd><code>{p.type}</code><span>{p.note}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <p className="csb__cap">Interactive rebuild of the one-page documentation layout I designed at Esri (NDA-safe, generic props). Compare variants in seconds without leaving the page.</p>
    </div>
  );
}
