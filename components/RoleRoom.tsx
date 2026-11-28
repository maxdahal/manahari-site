"use client";

/* Luna, "Four roles in four places": the operating room from above, with a
   tab per role. Choosing a role lights where that person stands and what they
   look at, and shows what they need. Rebuilt from the v1 RolesTabs/RolesRoom
   pair (manahari-site/src/components/site/roles-*.tsx). Schematic, not to scale. */
import { useRef, useState, type KeyboardEvent } from "react";

type Role = {
  name: string;
  place: string;
  needs: string;
  mode: "Works in glances" | "Has time to read";
  at: [number, number];
  /* the area this role looks at, by id */
  looks: "console" | "wall" | "room" | "machine";
};

const ROLES: Role[] = [
  { name: "Surgeon", place: "Seated at the console", mode: "Works in glances", at: [118, 318], looks: "console",
    needs: "Hands on the controllers, eyes on the endoscope video feed on the primary display. Needs to mark, measure and capture anatomy without losing orientation." },
  { name: "Scrub nurse", place: "Sterile, at the patient table", mode: "Works in glances", at: [330, 142], looks: "wall",
    needs: "4 to 6 feet from the wall display. Needs to glance up and see right away what the surgeon is pointing at." },
  { name: "Circulating nurse", place: "Moves around the room", mode: "Works in glances", at: [468, 318], looks: "room",
    needs: "Handles equipment logs and patient privacy." },
  { name: "Biomed engineer", place: "At the hardware", mode: "Has time to read", at: [560, 168], looks: "machine",
    needs: "Inspects hardware modules, arm firmware and system error codes. The only role with time to read dense text." },
];

export function RoleRoom() {
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const r = ROLES[sel];

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const last = ROLES.length - 1;
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? (sel === last ? 0 : sel + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (sel === 0 ? last : sel - 1)
      : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setSel(next);
    tabs.current[next]?.focus();
  }

  const on = (id: Role["looks"]) => (r.looks === id ? " is-on" : "");

  return (
    <figure className="viz roomviz">
      <div className="viz__tabs" role="tablist" aria-label="Roles in the operating room" onKeyDown={onKey}>
        {ROLES.map((x, i) => (
          <button key={x.name} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`role-tab-${i}`} aria-selected={i === sel} aria-controls="role-panel" tabIndex={i === sel ? 0 : -1} onClick={() => setSel(i)}>
            {x.name}
          </button>
        ))}
      </div>

      <div className="roomviz__stage">
        <svg viewBox="0 0 640 400" role="img" aria-label={`Operating room from above. ${r.name}: ${r.place.toLowerCase()}.`}>
          {/* areas */}
          <g className={`roomviz__area${on("wall")}`}><rect x="220" y="22" width="200" height="34" rx="6" /><text x="320" y="44">Wall display</text></g>
          <g className="roomviz__area roomviz__area--table"><rect x="250" y="168" width="140" height="104" rx="10" /><text x="320" y="225">Patient table</text></g>
          <g className={`roomviz__area${on("console")}`}><rect x="40" y="250" width="150" height="110" rx="8" /><text x="115" y="285">Console</text></g>
          <g className={`roomviz__area${on("machine")}`}><rect x="510" y="70" width="100" height="70" rx="8" /><text x="560" y="110">Hardware</text></g>

          {/* what the chosen role looks at */}
          {r.looks === "wall" ? (
            <g className="roomviz__sight">
              <line x1={r.at[0]} y1={r.at[1] - 12} x2="320" y2="60" />
              <text x="344" y="106">4–6 ft</text>
            </g>
          ) : null}
          {r.looks === "console" ? <g className="roomviz__sight"><line x1={r.at[0]} y1={r.at[1] - 12} x2="115" y2="296" /></g> : null}
          {r.looks === "machine" ? <g className="roomviz__sight"><line x1={r.at[0]} y1={r.at[1] - 12} x2="560" y2="144" /></g> : null}
          {r.looks === "room" ? <path className="roomviz__path" d="M468 318 C 560 300 600 230 540 200 S 440 120 430 150 S 440 300 468 318" /> : null}

          {/* people */}
          {ROLES.map((x, i) => (
            <g key={x.name} className={`roomviz__person${i === sel ? " is-on" : ""}`}>
              <circle cx={x.at[0]} cy={x.at[1]} r={i === sel ? 11 : 8} />
              {i === sel ? <circle className="roomviz__ring" cx={x.at[0]} cy={x.at[1]} r="18" /> : null}
            </g>
          ))}
        </svg>

        <div className="roomviz__note" role="tabpanel" id="role-panel" aria-labelledby={`role-tab-${sel}`} aria-live="polite">
          <p className="roomviz__place">{r.place}</p>
          <h4 className="roomviz__name">{r.name}</h4>
          <p>{r.needs}</p>
          <p className={`roomviz__mode${r.mode === "Has time to read" ? " is-read" : ""}`}>{r.mode}</p>
        </div>
      </div>
      <figcaption>Schematic, not to scale. Pick a role to see where they stand and what they look at.</figcaption>
    </figure>
  );
}
