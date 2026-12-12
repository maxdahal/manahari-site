"use client";

import { useState } from "react";

type Mode = "before" | "after";

type LaneId = "bedside" | "console" | "auth";

type Task = {
  id: string;
  lane: LaneId;
  owner: "Bedside" | "Console";
  label: string;
};

const TASKS: Task[] = [
  { id: "b1", lane: "bedside", owner: "Bedside", label: "Confirm sterile drape on Arms 1-4" },
  { id: "b2", lane: "bedside", owner: "Bedside", label: "Verify trocar docking" },
  { id: "b3", lane: "bedside", owner: "Bedside", label: "Check instrument tray lock" },
  { id: "c1", lane: "console", owner: "Console", label: "Verify primary and wall displays" },
  { id: "c2", lane: "console", owner: "Console", label: "Run endoscope white balance" },
  { id: "c3", lane: "console", owner: "Console", label: "Confirm audio and recording storage" },
  { id: "a1", lane: "auth", owner: "Console", label: "Surgeon badge sign-in" },
  { id: "a2", lane: "auth", owner: "Console", label: "Load procedure profile" },
];

const LANES: { id: LaneId; title: string; owner: "Bedside" | "Console"; role: string }[] = [
  { id: "bedside", title: "Bedside setup", owner: "Bedside", role: "Circulating and scrub nurse" },
  { id: "console", title: "Console checks", owner: "Console", role: "Biomed or console tech" },
  { id: "auth", title: "Surgeon sign-in", owner: "Console", role: "Surgeon at console" },
];

/* NDA-safe interactive rebuild of Luna's case setup workflow.
   Compares the old one-person-at-a-time flow (~10 min, 5-10 clicks each) against
   parallel lanes with owner tags and a three-state Start Case button. */
export function CaseSetupDemo() {
  const [mode, setMode] = useState<Mode>("after");
  const [done, setDone] = useState<Record<string, boolean>>({ b1: true, c1: true, a1: true });
  const [blocked, setBlocked] = useState(false);

  const completedCount = TASKS.filter((t) => done[t.id]).length;
  const remaining = TASKS.length - completedCount;

  function toggleTask(id: string) {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function completeAll() {
    const next: Record<string, boolean> = {};
    for (const t of TASKS) next[t.id] = true;
    setDone(next);
    setBlocked(false);
  }

  function resetTasks() {
    setDone({ b1: true, c1: true, a1: true });
    setBlocked(false);
  }

  const startState: "blocked" | "outstanding" | "ready" = blocked
    ? "blocked"
    : remaining > 0
      ? "outstanding"
      : "ready";

  const laneTaps = (lane: LaneId) => TASKS.filter((t) => t.lane === lane && done[t.id]).length;

  return (
    <div className="lproto" aria-label="Interactive Luna case setup prototype">
      <div className="lproto__bar">
        <div className="lproto__seg" role="tablist" aria-label="Case setup version">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            className={mode === "before" ? "is-on" : ""}
            onClick={() => setMode("before")}
          >
            Before: Sequential (~10 min)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "after"}
            className={mode === "after" ? "is-on" : ""}
            onClick={() => setMode("after")}
          >
            After: Parallel (~5 min)
          </button>
        </div>

        {mode === "after" ? (
          <div className="lproto__quick">
            <button
              type="button"
              className={`lproto__chip${blocked ? " is-danger" : ""}`}
              aria-pressed={blocked}
              onClick={() => setBlocked((b) => !b)}
            >
              {blocked ? "Clear fault" : "Simulate blocker"}
            </button>
            <button type="button" className="lproto__chip" onClick={remaining === 0 ? resetTasks : completeAll}>
              {remaining === 0 ? "Reset" : "Complete all"}
            </button>
          </div>
        ) : null}
      </div>

      {mode === "before" ? (
        <div className="lsetup lsetup--old">
          <div className="lsetup__meta">
            <span>1 person at a time</span>
            <span>5 to 10 clicks per person</span>
            <span>About 10 minutes total</span>
          </div>
          <ol className="lsetup__seq">
            <li className="is-active">
              <span className="lsetup__step">Step 1</span>
              <div>
                <b>Bedside checks (in progress)</b>
                <p>No owner tag. Console tech and surgeon wait for this step to finish.</p>
              </div>
              <span className="lsetup__tag">Waiting...</span>
            </li>
            <li className="is-locked">
              <span className="lsetup__step">Step 2</span>
              <div>
                <b>Console calibration</b>
                <p>Locked until Step 1 completes.</p>
              </div>
              <span className="lsetup__tag">Locked</span>
            </li>
            <li className="is-locked">
              <span className="lsetup__step">Step 3</span>
              <div>
                <b>Surgeon authentication</b>
                <p>Locked until Step 2 completes.</p>
              </div>
              <span className="lsetup__tag">Locked</span>
            </li>
          </ol>
          <div className="lsetup__foot">
            <p className="lsetup__hint">The old Start Case button stayed greyed out without saying what was missing.</p>
            <button type="button" className="lsetup__start is-disabled" disabled>
              Start Case
            </button>
          </div>
        </div>
      ) : (
        <div className="lsetup">
          <div className="lsetup__meta">
            <span>All 3 lanes active at once</span>
            <span>Under 4 taps per person</span>
            <span>About 5 minutes in simulation runs</span>
          </div>

          <div className="lsetup__lanes">
            {LANES.map((lane) => {
              const items = TASKS.filter((t) => t.lane === lane.id);
              const laneDone = items.filter((t) => done[t.id]).length;
              const isLaneBlocked = blocked && lane.id === "bedside";
              return (
                <div key={lane.id} className={`lsetup__lane${isLaneBlocked ? " is-blocked" : ""}`}>
                  <div className="lsetup__lanehead">
                    <div>
                      <span className={`lsetup__owner is-${lane.owner.toLowerCase()}`}>{lane.owner}</span>
                      <h4>{lane.title}</h4>
                    </div>
                    <span className="lsetup__count">
                      {laneDone}/{items.length} · {laneTaps(lane.id)} {laneTaps(lane.id) === 1 ? "tap" : "taps"}
                    </span>
                  </div>
                  <ul className="lsetup__tasks">
                    {items.map((t) => {
                      const checked = !!done[t.id];
                      return (
                        <li key={t.id}>
                          <button
                            type="button"
                            className={`lsetup__task${checked ? " is-done" : ""}`}
                            aria-pressed={checked}
                            onClick={() => toggleTask(t.id)}
                          >
                            <span className="lsetup__box" aria-hidden="true">
                              {checked ? (
                                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                                </svg>
                              ) : null}
                            </span>
                            <span>{t.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className={`lsetup__foot is-${startState}`}>
            <div className="lsetup__status" aria-live="polite">
              <i className="lsetup__dot" aria-hidden="true" />
              {startState === "blocked" ? (
                <span>
                  <b>Blocked:</b> Arm 2 sterile drape unconfirmed (Bedside). Clear the fault before starting.
                </span>
              ) : startState === "outstanding" ? (
                <span>
                  <b>Tasks outstanding:</b> {remaining} {remaining === 1 ? "task" : "tasks"} remaining across open lanes.
                </span>
              ) : (
                <span>
                  <b>Ready:</b> All Bedside and Console checks confirmed.
                </span>
              )}
            </div>
            <button
              type="button"
              className={`lsetup__start is-${startState}`}
              disabled={startState !== "ready"}
              onClick={resetTasks}
            >
              {startState === "blocked"
                ? "Blocked: Check Arm 2"
                : startState === "outstanding"
                  ? `Tasks outstanding (${remaining})`
                  : "Start Case"}
            </button>
          </div>
        </div>
      )}

      <p className="lproto__cap">
        NDA-safe interactive rebuild of the parallel setup screen. Tap tasks across lanes or trigger a fault to test the three-state Start Case bar.
      </p>
    </div>
  );
}
