"use client";

/* Luna, "What I saw on the hardware tour": the old console named arms by
   number only, so a nurse had to match the number to a real arm in the room.
   Here the alert names an arm and the four arms carry no numbers; find it,
   and its two screens (touchscreen on the front, button display on the back)
   light up. Schematic: positions and alerts are stand-ins. */
import { useState } from "react";

const ARMS = [
  { n: 1, x: 96, y: 74, side: "top left" },
  { n: 2, x: 96, y: 226, side: "bottom left" },
  { n: 3, x: 324, y: 74, side: "top right" },
  { n: 4, x: 324, y: 226, side: "bottom right" },
];
const ROUNDS = [
  { arm: 2, msg: "Force limit exceeded" },
  { arm: 4, msg: "Instrument hot" },
];
/* the rows of the old alert list: identical rows, one of them is this round's */
const ROWS = (arm: number, msg: string) => [
  { arm: 2, msg: "Force limit exceeded" },
  { arm, msg },
  { arm: 2, msg: "Force limit exceeded" },
];

export function ArmFinder() {
  const [round, setRound] = useState(0);
  const [tried, setTried] = useState<number[]>([]);
  const [found, setFound] = useState(false);
  const { arm, msg } = ROUNDS[round];

  function pick(n: number) {
    if (found) return;
    if (n === arm) setFound(true);
    else if (!tried.includes(n)) setTried([...tried, n]);
  }
  function next() {
    setRound((round + 1) % ROUNDS.length);
    setTried([]);
    setFound(false);
  }

  const status = found
    ? `That’s arm ${arm}. Its error shows on both of its screens: the touchscreen on the front and the button display on the back. The alert named the arm by number only.`
    : tried.length
      ? `That’s arm ${tried[tried.length - 1]}. Try another.`
      : `The console says arm ${arm}. Which arm in the room is it? Pick one.`;

  return (
    <figure className="viz armfind">
      <div className="armfind__stage">
        <div className="armfind__console" aria-label="Old console alerts">
          <p className="armfind__head">Console alerts</p>
          <ul>
            {ROWS(arm, msg).map((r, i) => (
              <li key={i} className={i === 1 ? "is-on" : undefined}>Arm {r.arm} · {r.msg}</li>
            ))}
          </ul>
        </div>

        <svg viewBox="0 0 420 300" className="armfind__room" aria-label="Four robotic arms around the patient table, without numbers">
          <rect className="armfind__table" x="150" y="100" width="120" height="100" rx="10" />
          <text className="armfind__label" x="210" y="154">Patient</text>
          {ARMS.map((a) => {
            const isHit = found && a.n === arm;
            const isMiss = tried.includes(a.n);
            const inward = a.x < 210 ? 1 : -1;
            const toward = a.y < 150 ? 1 : -1;
            // front screen faces the table, back screen faces out
            const fx = a.x + inward * 30, fy = a.y + toward * 18;
            const bx = a.x - inward * 30, by = a.y - toward * 18;
            return (
              <g
                key={a.n}
                className={`armfind__arm${isHit ? " is-hit" : ""}${isMiss ? " is-miss" : ""}`}
                role="button"
                tabIndex={found ? -1 : 0}
                aria-label={isHit || isMiss ? `Arm ${a.n}, ${a.side}` : `Arm on the ${a.side}`}
                aria-disabled={found || undefined}
                onClick={() => pick(a.n)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(a.n); } }}
              >
                <line className="armfind__boom" x1={a.x} y1={a.y} x2={a.x + inward * 52} y2={a.y + toward * 40} />
                <rect className="armfind__screen" x={fx - 11} y={fy - 7} width="22" height="14" rx="2" />
                <rect className="armfind__screen" x={bx - 11} y={by - 7} width="22" height="14" rx="2" />
                <circle className="armfind__base" cx={a.x} cy={a.y} r="20" />
                {isHit || isMiss ? <text className="armfind__num" x={a.x} y={a.y + 5}>{a.n}</text> : null}
                {isHit ? (
                  <>
                    <text className="armfind__tag" x={fx} y={fy + toward * 22}>front</text>
                    <text className="armfind__tag" x={bx} y={by - toward * 16}>back</text>
                  </>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="armfind__bar">
        <p aria-live="polite">{status}</p>
        {found ? (
          <button type="button" className="btn btn--line" onClick={next}>Try arm {ROUNDS[(round + 1) % ROUNDS.length].arm}</button>
        ) : (
          <button type="button" className="btn btn--line" onClick={() => setFound(true)}>Show me</button>
        )}
      </div>
      <figcaption>Schematic, not to scale. Arm positions and alerts are stand-ins.</figcaption>
    </figure>
  );
}
