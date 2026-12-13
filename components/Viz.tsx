/* Pictures for the text-heavy parts of the case studies. Each one is drawn
   from the section's own words, so no new claims enter the page. Ink and
   paper do the drawing; green marks only the thing that was chosen, kept or
   is current. Styles live under "Case study pictures" in globals.css. */
import type { Block } from "@/content/types";
import { PALETTE } from "@/content/ku-palette";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

/* Ranked along one axis: the first item is the most certain. */
export function Ladder({ b }: { b: Of<"ladder"> }) {
  const n = b.items.length;
  return (
    <figure className="viz ladder" aria-label={b.label}>
      <div className="ladder__axis" aria-hidden="true"><span>{b.from}</span><span>{b.to}</span></div>
      <ol className="ladder__list">
        {b.items.map((x, i) => (
          <li key={x.term} style={{ "--k": 1 - i / (n - 1) } as React.CSSProperties}>
            <span className="ladder__mark" aria-hidden="true" />
            <b>{x.term}</b>
            <p>{x.text}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function Compare({ b }: { b: Of<"compare"> }) {
  return (
    <div className={`viz compare compare--${b.tone}`} style={{ "--n": b.cols.length } as React.CSSProperties}>
      {b.cols.map((c, i) => (
        <section key={c.title} className={`compare__col${i === b.cols.length - 1 ? " is-last" : ""}`}>
          <h4 className="compare__title">
            <span className="compare__icon" aria-hidden="true">{b.tone === "limits" ? (i ? "✕" : "✓") : i ? "→" : ""}</span>
            {c.title}
          </h4>
          <ul>
            {c.items.map((x) => (
              <li key={x.text}>{x.term ? <b>{x.term}</b> : null}<span>{x.text}</span></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/* Each phase holds the ones before it: the bar grows one step at a time. */
export function Phases({ b }: { b: Of<"phases"> }) {
  const n = b.items.length;
  const list = (
    <ol className={b.caption ? "phases" : "viz phases"} style={{ "--n": n } as React.CSSProperties}>
      {b.items.map((x, i) => (
        <li key={x.title}>
          <div className="phases__bar" aria-hidden="true">
            {b.items.map((_, j) => <i key={j} className={j <= i ? "is-on" : undefined} />)}
          </div>
          <span className="phases__tag">{x.tag}</span>
          <b>{x.title}</b>
          <p>{x.text}</p>
        </li>
      ))}
    </ol>
  );
  return b.caption ? <figure className="viz phases-fig">{list}<figcaption>{b.caption}</figcaption></figure> : list;
}

/* a time budget on one line from 0 to max seconds; each mark sits at its share */
export function TimeBudget({ b }: { b: Of<"timebudget"> }) {
  return (
    <figure className="viz tbud">
      <figcaption className="viz__label">{b.label}</figcaption>
      <div className="tbud__track" aria-hidden="true">
        {b.marks.map((m) => <i key={m.term} style={{ width: `${(m.value / b.max) * 100}%` }} />)}
      </div>
      <dl className="tbud__marks">
        {b.marks.map((m) => (
          <div key={m.term} style={{ "--at": `${(m.value / b.max) * 100}%` } as React.CSSProperties}>
            <dt>{m.term}</dt>
            <dd>{m.text}</dd>
          </div>
        ))}
      </dl>
      {b.caption ? <p className="tbud__src">{b.caption}</p> : null}
    </figure>
  );
}

export function Bars({ b }: { b: Of<"bars"> }) {
  return (
    <figure className="viz bars">
      <figcaption className="viz__label">{b.label}</figcaption>
      <ul>
        {b.items.map((x) => (
          <li key={x.term}>
            <b className="bars__num">{x.value}%</b>
            <div className="bars__body">
              <span className="bars__term">{x.term}</span>
              <span className="bars__track" aria-hidden="true"><i style={{ width: `${x.value}%` }} /></span>
              <span className="bars__so">{x.text}</span>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/* "50%+ less": the old measure as a full bar, the new one at half or under. */
export function Cuts({ b }: { b: Of<"cuts"> }) {
  return (
    <div className="viz cuts">
      {b.items.map((x) => (
        <figure key={x.term} className="cuts__item">
          <b className="cuts__term">{x.term}</b>
          <div className="cuts__rows" aria-hidden="true">
            <span>{b.before}</span><span className="cuts__bar cuts__bar--old"><i /></span>
            <span>{b.after}</span><span className="cuts__bar cuts__bar--new"><i /><em>half or less</em></span>
          </div>
          <figcaption>{x.text}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Tree({ b }: { b: Of<"tree"> }) {
  return (
    <figure className="viz tree" style={{ "--n": b.groups.length } as React.CSSProperties}>
      <p className="tree__root">{b.root}</p>
      <ul className="tree__groups">
        {b.groups.map((g) => (
          <li key={g.term}>
            <b>{g.term}</b>
            {g.items.length ? <ul>{g.items.map((t) => <li key={t}>{t}</li>)}</ul> : null}
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function Chain({ b }: { b: Of<"chain"> }) {
  return (
    <div className="viz chain">
      {b.rows.map((r) => (
        <div key={r.label} className="chain__row">
          <p className="viz__label">{r.label}</p>
          <ol>
            {r.steps.map((s, i) => <li key={s}><span className="chain__n" aria-hidden="true">{i + 1}</span>{s}</li>)}
          </ol>
        </div>
      ))}
    </div>
  );
}

/* Five phone sketches, drawn plainly: what each concept put first. */
function Sketch({ i }: { i: number }) {
  const line = (x: number, y: number, w: number, k = 0) => <rect key={`${x}-${y}-${k}`} x={x} y={y} width={w} height="4" rx="2" className="sk__line" />;
  const body = [
    // A · photo grid: pictures, no prices
    <g key="a">{[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={14 + c * 38} y={30 + r * 40} width="32" height="32" rx="4" className="sk__img" />))}</g>,
    // B · category list
    <g key="b">{[0, 1, 2].map((r) => <g key={r}>{line(14, 30 + r * 42, 30)}{line(14, 42 + r * 42, 62, 1)}{line(14, 52 + r * 42, 52, 2)}</g>)}</g>,
    // C · popular first
    <g key="c"><rect x="14" y="30" width="70" height="44" rx="5" className="sk__img" /><path d="M49 42l3.5 7 7.5 1-5.5 5 1.5 7.5-7-3.8-7 3.8 1.5-7.5-5.5-5 7.5-1z" className="sk__star" />{[0, 1, 2].map((r) => <g key={r}><rect x="14" y={84 + r * 22} width="16" height="16" rx="3" className="sk__img" />{line(36, 88 + r * 22, 40)}</g>)}</g>,
    // D · language first
    <g key="d">{line(26, 40, 46)}{[0, 1, 2].map((r) => <g key={r}><rect x="20" y={56 + r * 26} width="58" height="18" rx="9" className={r ? "sk__pill" : "sk__pill is-on"} /><rect x="34" y={63 + r * 26} width="30" height="4" rx="2" className="sk__line" /></g>)}</g>,
    // E · guided steps
    <g key="e">{[0, 1, 2, 3].map((d) => <circle key={d} cx={31 + d * 12} cy="34" r="3.5" className={d === 0 ? "sk__dot is-on" : "sk__dot"} />)}<rect x="14" y="50" width="70" height="52" rx="5" className="sk__img" />{line(24, 112, 50)}<rect x="14" y="128" width="70" height="18" rx="9" className="sk__btn" /></g>,
  ][i];
  return (
    <svg viewBox="0 0 98 170" aria-hidden="true">
      <rect x="4" y="4" width="90" height="162" rx="14" className="sk__phone" />
      <rect x="38" y="12" width="22" height="4" rx="2" className="sk__line" />
      {body}
    </svg>
  );
}

export function Concepts({ b }: { b: Of<"concepts"> }) {
  return (
    <ol className="viz concepts">
      {b.items.map((x, i) => {
        const kept = x.term.startsWith(b.kept);
        return (
          <li key={x.term} className={kept ? "is-kept" : undefined}>
            <Sketch i={i} />
            {x.term.includes(" · ") ? <><span className="concepts__tag">Concept {x.term.split(" · ")[0]}</span><b>{x.term.split(" · ")[1]}</b></> : <b>{x.term}</b>}
            <p>{x.text}</p>
            {kept ? <span className="concepts__kept">Final design built on this</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

/* KU: every raw hex given a plain role name and a token. */
export function KuTokens() {
  const named = PALETTE.filter((s) => s.token && s.id !== "text");
  return (
    <figure className="viz kutok">
      <ul>
        {named.map((s) => (
          <li key={s.id}>
            <span className="kutok__chip" style={{ background: s.hex }} aria-hidden="true" />
            <b>{s.name}</b>
            <code>{s.token}</code>
            <s>{s.hex}</s>
          </li>
        ))}
      </ul>
      <figcaption>The palette by role name. Pages use the token, not the hex.</figcaption>
    </figure>
  );
}

/* Who owned which part: one row per person, their parts as chips. */
export function Owners({ b }: { b: Of<"owners"> }) {
  return (
    <dl className="viz owners">
      {b.items.map((x, i) => (
        <div key={x.who} className={i === 0 ? "is-me" : undefined}>
          <dt>{x.who}</dt>
          <dd><ul>{x.owned.map((t) => <li key={t}>{t}</li>)}</ul></dd>
        </div>
      ))}
    </dl>
  );
}

/* Open questions: a dashed ring, since none of them is answered yet. */
export function Todo({ b }: { b: Of<"todo"> }) {
  return (
    <ul className="viz todo" aria-label={b.label}>
      {b.items.map((x) => (
        <li key={x.term}>
          <span className="todo__ring" aria-hidden="true" />
          <b>{x.term}</b>
          <p>{x.text}</p>
        </li>
      ))}
    </ul>
  );
}
