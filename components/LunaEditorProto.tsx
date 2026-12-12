"use client";

import { useState, type MouseEvent } from "react";

type View = "wireframe" | "prototype";
type Tool = "pin" | "measure";

type Pin = { id: number; x: number; y: number };

const REGIONS = [
  {
    n: 1,
    name: "Breadcrumb and case header",
    where: "Top left",
    why: "Shows the active procedure step and a single back path to the gallery without crowding the live feed.",
  },
  {
    n: 2,
    name: "Unobstructed camera feed",
    where: "Center",
    why: "Nothing permanent sits over the anatomy. In annotation mode, a cyan border signals that a tap will place a mark.",
  },
  {
    n: 3,
    name: "Mode status and safety priority",
    where: "Top right",
    why: "Shows live recording or annotation status. A critical hardware alert takes over here first and overrides markup tools.",
  },
  {
    n: 4,
    name: "Timeline with procedure markers",
    where: "Below feed",
    why: "Connects time-based capture with procedure-step review so residents jump straight to tagged moments.",
  },
  {
    n: 5,
    name: "Glove-sized labeled toolbar",
    where: "Bottom edge",
    why: "Replaces nested side icon tabs with one row of 48px+ labeled buttons sized for gloved hands.",
  },
  {
    n: 6,
    name: "Corner captures player",
    where: "Bottom right",
    why: "Opens recent stills and clips inside a compact corner player instead of a sliding drawer that shifted the live video.",
  },
];

const INITIAL_PINS: Pin[] = [
  { id: 1, x: 34, y: 38 },
  { id: 2, x: 67, y: 54 },
];

/* NDA-safe interactive rebuild of Luna's 6-region wireframe and V6 live annotation
   prototype, including selective wall mirroring and fail-safe alert override. */
export function LunaEditorProto() {
  const [view, setView] = useState<View>("prototype");
  const [region, setRegion] = useState<number>(2);

  const [annotating, setAnnotating] = useState(true);
  const [tool, setTool] = useState<Tool>("pin");
  const [pins, setPins] = useState<Pin[]>(INITIAL_PINS);
  const [showMeasure, setShowMeasure] = useState(true);
  const [recording, setRecording] = useState(false);
  const [alertOn, setAlertOn] = useState(false);

  const selectedRegion = REGIONS.find((r) => r.n === region) ?? REGIONS[1];

  function handleFeedClick(e: MouseEvent<HTMLDivElement>) {
    if (!annotating || recording || alertOn) return;
    if (tool === "measure") {
      setShowMeasure((m) => !m);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    const clampedX = Math.max(10, Math.min(90, x));
    const clampedY = Math.max(16, Math.min(84, y));
    setPins((prev) => {
      const next = prev.length >= 5 ? prev.slice(1) : prev;
      return [...next, { id: (prev[prev.length - 1]?.id ?? 0) + 1, x: clampedX, y: clampedY }];
    });
  }

  function toggleRecord() {
    setAlertOn(false);
    setRecording((r) => {
      const next = !r;
      if (next) setAnnotating(false);
      return next;
    });
  }

  function toggleAnnotate() {
    if (recording || alertOn) return;
    setAnnotating((a) => !a);
  }

  function toggleAlert() {
    setAlertOn((a) => !a);
  }

  function resetMarks() {
    setPins(INITIAL_PINS);
    setShowMeasure(true);
  }

  return (
    <div className="lproto" aria-label="Luna wireframe and live annotation console prototype">
      <div className="lproto__bar">
        <div className="lproto__seg" role="tablist" aria-label="Console view">
          <button
            type="button"
            role="tab"
            aria-selected={view === "wireframe"}
            className={view === "wireframe" ? "is-on" : ""}
            onClick={() => setView("wireframe")}
          >
            Annotated wireframe (6 regions)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "prototype"}
            className={view === "prototype" ? "is-on" : ""}
            onClick={() => setView("prototype")}
          >
            Interactive prototype
          </button>
        </div>

        {view === "prototype" ? (
          <div className="lproto__quick">
            <button
              type="button"
              className={`lproto__chip${alertOn ? " is-danger" : ""}`}
              aria-pressed={alertOn}
              onClick={toggleAlert}
            >
              {alertOn ? "Dismiss safety alert" : "Simulate safety alert"}
            </button>
            <button type="button" className="lproto__chip" onClick={resetMarks}>
              Reset pins
            </button>
          </div>
        ) : null}
      </div>

      {view === "wireframe" ? (
        <div className="lwf">
          <div className="lwf__board" role="group" aria-label="Six-region console wireframe">
            <button
              type="button"
              className={`lwf__zone lwf__z1${region === 1 ? " is-on" : ""}`}
              onClick={() => setRegion(1)}
            >
              <span className="lwf__pin">1</span>
              <span>&lt; Gallery / Procedure step</span>
            </button>

            <button
              type="button"
              className={`lwf__zone lwf__z3${region === 3 ? " is-on" : ""}`}
              onClick={() => setRegion(3)}
            >
              <span className="lwf__pin">3</span>
              <span>Mode / Safety alert</span>
            </button>

            <button
              type="button"
              className={`lwf__zone lwf__z2${region === 2 ? " is-on" : ""}`}
              onClick={() => setRegion(2)}
            >
              <span className="lwf__pin">2</span>
              <span className="lwf__feedtxt">Unobstructed live endoscope feed (cyan frame in annotation mode)</span>
            </button>

            <button
              type="button"
              className={`lwf__zone lwf__z4${region === 4 ? " is-on" : ""}`}
              onClick={() => setRegion(4)}
            >
              <span className="lwf__pin">4</span>
              <span>Timeline with capture and procedure markers</span>
            </button>

            <button
              type="button"
              className={`lwf__zone lwf__z5${region === 5 ? " is-on" : ""}`}
              onClick={() => setRegion(5)}
            >
              <span className="lwf__pin">5</span>
              <span>Single labeled toolbar (48px+ glove targets)</span>
            </button>

            <button
              type="button"
              className={`lwf__zone lwf__z6${region === 6 ? " is-on" : ""}`}
              onClick={() => setRegion(6)}
            >
              <span className="lwf__pin">6</span>
              <span>Corner captures player</span>
            </button>
          </div>

          <div className="lwf__inspector" aria-live="polite">
            <div className="lwf__pills">
              {REGIONS.map((r) => (
                <button
                  key={r.n}
                  type="button"
                  className={region === r.n ? "is-on" : ""}
                  onClick={() => setRegion(r.n)}
                >
                  {r.n}. {r.name}
                </button>
              ))}
            </div>
            <div className="lwf__detail">
              <span className="lwf__where">Region {selectedRegion.n} · {selectedRegion.where}</span>
              <h4>{selectedRegion.name}</h4>
              <p>{selectedRegion.why}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="led">
          <div className="led__screens">
            {/* Primary surgeon console */}
            <div className={`led__console${annotating && !alertOn ? " is-annotating" : ""}${alertOn ? " is-alert" : ""}`}>
              <div className="led__top">
                <span className="led__crumb">&lt; Gallery · Case 04 · Step 2</span>
                {alertOn ? (
                  <span className="led__badge is-error">! Arm 2 · Force limit exceeded</span>
                ) : recording ? (
                  <span className="led__badge is-rec">● REC 00:14</span>
                ) : annotating ? (
                  <span className="led__badge is-cyan">Annotation mode active</span>
                ) : (
                  <span className="led__badge">Live view</span>
                )}
              </div>

              <div
                className={`led__feed${annotating && !recording && !alertOn ? " is-clickable" : ""}`}
                onClick={handleFeedClick}
                role="button"
                tabIndex={0}
                aria-label={annotating ? "Endoscope feed in annotation mode. Click to place a numbered pin." : "Endoscope feed in live view."}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && annotating && !recording && !alertOn) {
                    e.preventDefault();
                    setPins((prev) => [...prev.slice(-4), { id: (prev[prev.length - 1]?.id ?? 0) + 1, x: 50, y: 46 }]);
                  }
                }}
              >
                {/* NDA-safe stylized optical scope geometry (no real patient imagery) */}
                <svg className="led__scope" viewBox="0 0 640 340" aria-hidden="true">
                  <defs>
                    <radialGradient id="scopeGlow" cx="50%" cy="55%" r="60%">
                      <stop offset="0%" stopColor="#2A343B" />
                      <stop offset="65%" stopColor="#14191D" />
                      <stop offset="100%" stopColor="#090B0D" />
                    </radialGradient>
                  </defs>
                  <rect width="640" height="340" fill="url(#scopeGlow)" />
                  <circle cx="320" cy="170" r="148" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <path d="M120 245 Q240 165 360 192 T545 148" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="4 6" />
                  <path d="M180 120 Q300 155 460 105" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
                  {showMeasure ? (
                    <g>
                      <line x1="218" y1="129" x2="429" y2="184" stroke="#64D2FF" strokeWidth="2" strokeDasharray="6 6" />
                      <rect x="290" y="138" width="66" height="24" rx="6" fill="rgba(16,22,27,0.9)" stroke="#64D2FF" strokeWidth="1" />
                      <text x="323" y="154" textAnchor="middle" fill="#F5F7FA" fontSize="11.5" fontWeight="600">3.27 cm</text>
                    </g>
                  ) : null}
                </svg>

                {pins.map((p) => (
                  <span
                    key={p.id}
                    className="led__pin"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    {p.id}
                  </span>
                ))}

                {alertOn ? (
                  <div className="led__override" role="alert">
                    <span className="led__overicon" aria-hidden="true">!</span>
                    <div>
                      <b>Arm 2 · Force limit exceeded</b>
                      <span>Markup tools paused until fault is cleared. Hardware priority overrides annotation.</span>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="led__timeline" aria-hidden="true">
                <span>00:12:04</span>
                <div className="led__track">
                  <i className="is-seg" style={{ left: "14%", width: "16%" }} />
                  <i className="is-seg" style={{ left: "58%", width: "20%" }} />
                  <b className="is-dot" style={{ left: "26%" }} />
                  <b className="is-dot" style={{ left: "72%" }} />
                </div>
                <span>01:54:30</span>
              </div>

              <div className={`led__dock${recording || alertOn ? " is-dimmed" : ""}`}>
                <button
                  type="button"
                  className={`led__btn${recording ? " is-stop" : ""}`}
                  onClick={toggleRecord}
                  disabled={alertOn}
                >
                  {recording ? "Stop Rec" : "Record"}
                </button>
                <button
                  type="button"
                  className={`led__btn${annotating ? " is-cyan" : ""}`}
                  onClick={toggleAnnotate}
                  disabled={recording || alertOn}
                >
                  {annotating ? "✓ Done" : "Annotate"}
                </button>
                <button
                  type="button"
                  className={`led__btn${annotating && tool === "pin" ? " is-on" : ""}`}
                  onClick={() => { setAnnotating(true); setTool("pin"); }}
                  disabled={recording || alertOn}
                >
                  Pin
                </button>
                <button
                  type="button"
                  className={`led__btn${annotating && tool === "measure" ? " is-on" : ""}`}
                  onClick={() => { setAnnotating(true); setTool("measure"); setShowMeasure((m) => !m); }}
                  disabled={recording || alertOn}
                >
                  Measure
                </button>
                <button
                  type="button"
                  className="led__btn"
                  onClick={() => setPins([])}
                  disabled={recording || alertOn || pins.length === 0}
                >
                  Clear
                </button>
                <span className="led__captures">Captures · {pins.length + 2}</span>
              </div>
            </div>

            {/* Selective wall display mirror */}
            <aside className="led__wall" aria-label="Wall display selective mirror">
              <div className="led__wallhead">
                <b>Wall display</b>
                <span>Scrub nurse · 4-6 ft</span>
              </div>
              <div className="led__wallfeed">
                <svg className="led__scope" viewBox="0 0 320 180" aria-hidden="true">
                  <rect width="320" height="180" fill="#121619" />
                  <circle cx="160" cy="90" r="72" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <path d="M55 130 Q120 88 182 102 T275 78" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" strokeDasharray="3 4" />
                  {showMeasure ? (
                    <line x1="109" y1="68" x2="215" y2="97" stroke="#64D2FF" strokeWidth="1.6" strokeDasharray="4 4" />
                  ) : null}
                </svg>
                {pins.map((p) => (
                  <span
                    key={p.id}
                    className="led__pin led__pin--sm"
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    {p.id}
                  </span>
                ))}
                {alertOn ? <span className="led__wallalert">! Arm 2 fault</span> : null}
              </div>
              <p className="led__wallnote">
                Selective mirroring: shows only the video feed and numbered marks. Console menus and toolbars stay off the wall screen.
              </p>
            </aside>
          </div>
        </div>
      )}

      <p className="lproto__cap">
        NDA-safe interactive console rebuild (stand-in scope geometry, no patient video). Click the feed in Annotation mode to drop numbered pins, watch the wall monitor mirror them, or trigger Record and Safety Alert states.
      </p>
    </div>
  );
}
