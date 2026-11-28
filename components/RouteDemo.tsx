"use client";

/* Luminary: the Phase 1 route toggles on a made-up campus. Turn them on and
   the route changes the way the case study describes: around stairs, around
   steep slopes, through a building elevator, and rerouted with a banner when
   that elevator is reported out. Schematic, not real UNC geography. */
import { useState } from "react";

type Route = { id: string; d: string; stairs: boolean; steep: boolean; elevator: boolean; mins: number };

const ROUTES: Route[] = [
  { id: "stairs", d: "M60 220 L300 150 L560 90", stairs: true, steep: false, elevator: false, mins: 6 },
  { id: "inside", d: "M60 220 L170 120 L300 70 L430 70 L560 90", stairs: false, steep: false, elevator: true, mins: 8 },
  { id: "ramp", d: "M60 220 L220 250 L380 210 L560 90", stairs: false, steep: true, elevator: false, mins: 8 },
  { id: "around", d: "M60 220 L120 330 L470 330 L600 200 L560 90", stairs: false, steep: false, elevator: false, mins: 12 },
];

const TOGGLES = [
  { id: "wheel", label: "Wheelchair Accessible" },
  { id: "slope", label: "Avoid Steep Slopes" },
  { id: "lift", label: "Indoor Elevator Access" },
] as const;
type T = (typeof TOGGLES)[number]["id"];

export function RouteDemo() {
  const [on, setOn] = useState<Record<T, boolean>>({ wheel: false, slope: false, lift: false });
  const [outage, setOutage] = useState(false);

  const ok = ROUTES.filter((r) =>
    !(on.wheel && r.stairs) && !(on.slope && r.steep) && !(r.elevator && (!on.lift || outage)));
  const route = [...ok].sort((a, b) => a.mins - b.mins)[0] ?? ROUTES[3];
  const note = route.stairs ? "Shortest route. It takes the stairs."
    : route.steep ? "No stairs, but a steep slope. The graph flags it before you set off."
    : route.elevator ? "Through the building, by its elevator."
    : "The long way round: no stairs, no steep slope.";

  return (
    <figure className="viz route">
      <div className="route__stage">
        <div className="route__controls">
          <p className="viz__label">Route options</p>
          {TOGGLES.map((t) => (
            <label key={t.id} className="route__toggle">
              <input type="checkbox" role="switch" checked={on[t.id]} onChange={(e) => setOn({ ...on, [t.id]: e.target.checked })} />
              <span className="route__switch" aria-hidden="true" />
              {t.label}
            </label>
          ))}
          <button type="button" className="btn btn--line route__report" aria-pressed={outage} onClick={() => setOutage(!outage)}>
            {outage ? "Elevator back in service" : "Report the elevator out"}
          </button>
        </div>

        <div className="route__map">
          {outage && on.lift ? <p className="route__banner" role="status">Elevator out of service. Route updated.</p> : null}
          <svg viewBox="0 0 640 380" role="img" aria-label={`Campus schematic. ${note} About ${route.mins} minutes.`}>
            <rect className="route__bldg" x="250" y="40" width="200" height="60" rx="8" />
            <text className="route__lbl" x="350" y="30">Library</text>
            <rect className="route__bldg" x="500" y="50" width="110" height="80" rx="8" />
            <text className="route__lbl" x="555" y="148">Class</text>
            <rect className="route__bldg" x="20" y="200" width="80" height="60" rx="8" />
            <text className="route__lbl" x="60" y="282">Dorm</text>
            <path className="route__hill" d="M180 250 Q 300 175 420 220" />
            {ROUTES.map((r) => <path key={r.id} d={r.d} className={`route__path${r.id === route.id ? " is-on" : ""}`} />)}
            {/* hazards */}
            <g className={`route__pin${route.stairs ? " is-hit" : ""}`}><rect x="286" y="136" width="28" height="28" rx="6" /><path d="M292 158h6v-6h6v-6h6" /></g>
            <text className="route__lbl" x="300" y="186">Stairs</text>
            <g className={`route__pin route__pin--warn${route.steep ? " is-hit" : ""}`}><path d="M300 222 L316 248 L284 248 Z" /><text x="300" y="245">!</text></g>
            <text className="route__lbl" x="300" y="268">Steep slope</text>
            <g className={`route__pin route__pin--lift${route.elevator ? " is-hit" : ""}${outage ? " is-out" : ""}`}><rect x="336" y="56" width="28" height="28" rx="6" /><path d="M344 68l6-6 6 6M344 72l6 6 6-6" /></g>
            <circle className="route__end" cx="60" cy="220" r="8" />
            <circle className="route__end" cx="560" cy="90" r="8" />
          </svg>
          <p className="route__note" aria-live="polite"><b>About {route.mins} min</b> {note}</p>
        </div>
      </div>
      <figcaption>Schematic campus, not to scale. Buildings and times are stand-ins.</figcaption>
    </figure>
  );
}
