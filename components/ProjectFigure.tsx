import type { Figure } from "@/lib/content/types";

const A = "var(--accent)";
const L = "var(--line)";
const S = "var(--surface)";

function wave(y: number, amp: number, freq: number, phase = 0, w = 640) {
  const p: string[] = [];
  for (let x = 0; x <= w; x += 4) {
    p.push(`${x},${(y + amp * Math.sin((x / 320) * Math.PI * 2 * freq + phase)).toFixed(1)}`);
  }
  return "M" + p.join(" L");
}

function Eeg() {
  return (
    <>
      <clipPath id="f-eeg"><rect x="20" y="20" width="280" height="160" rx="8" /></clipPath>
      <g clipPath="url(#f-eeg)">
        <g className="anim-scroll" style={{ ["--shift" as string]: "-320px", animationDuration: "8s" }}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path
              key={i}
              d={wave(38 + i * 18, 4 + (i % 3) * 1.5, 3 + (i % 4), i)}
              fill="none"
              stroke={i < 8 ? A : L}
              strokeWidth="1.3"
              opacity={0.35 + (i % 3) * 0.25}
            />
          ))}
        </g>
      </g>
      <text x="300" y="194" textAnchor="end" fontSize="11" className="fill-muted font-mono">8 / 22 channels · 78.9%</text>
    </>
  );
}

function Shrimp() {
  return (
    <>
      <path d="M20 120 Q80 110 160 120 T300 120 V180 H20 Z" fill={A} opacity="0.08" />
      <path d={wave(120, 3, 2, 0, 320)} fill="none" stroke={A} strokeWidth="1.5" opacity="0.6" />
      {[0, 0.8, 1.6].map((d) => (
        <circle key={d} cx="110" cy="150" r="22" fill="none" stroke={A} strokeWidth="1.2" className="anim-ripple" style={{ animationDelay: `${d}s` }} />
      ))}
      <rect x="104" y="142" width="12" height="16" rx="3" fill={A} />
      <line x1="110" y1="142" x2="110" y2="60" stroke={A} strokeWidth="1.2" />
      {[
        { x: 190, label: "pH", v: "7.8" },
        { x: 240, label: "°C", v: "28" },
        { x: 290, label: "ppt", v: "15" },
      ].map((g, i) => (
        <g key={g.label} className="anim-rise" style={{ animationDelay: `${i * 0.4}s` }}>
          <rect x={g.x - 22} y="36" width="44" height="40" rx="8" fill={S} stroke={L} />
          <text x={g.x} y="56" textAnchor="middle" fontSize="13" fontWeight="600" className="fill-ink">{g.v}</text>
          <text x={g.x} y="70" textAnchor="middle" fontSize="9" className="fill-muted">{g.label}</text>
        </g>
      ))}
      <rect x="70" y="40" width="80" height="22" rx="6" fill={S} stroke={L} />
      <text x="110" y="55" textAnchor="middle" fontSize="10" className="fill-muted font-mono">hydrophone</text>
    </>
  );
}

function Code() {
  const blocks = [
    { y: 40, w: 120, t: "when started" },
    { y: 72, w: 150, t: "repeat 10" },
    { y: 104, w: 130, t: "move 5 steps", indent: true },
    { y: 136, w: 110, t: "turn 15°", indent: true },
  ];
  return (
    <>
      {blocks.map((b, i) => (
        <g key={i} className="anim-rise" style={{ animationDelay: `${i * 0.25}s` }}>
          <rect x={b.indent ? 52 : 30} y={b.y} width={b.w} height="26" rx="6" fill={A} opacity={0.15 + i * 0.12} />
          <text x={(b.indent ? 52 : 30) + 10} y={b.y + 17} fontSize="11" className="fill-ink font-mono">{b.t}</text>
        </g>
      ))}
      <rect x="200" y="50" width="100" height="70" rx="10" fill={S} stroke={L} />
      <text x="212" y="72" fontSize="10" className="fill-muted">“make the cat</text>
      <text x="212" y="86" fontSize="10" className="fill-muted">walk in a circle”</text>
      <circle cx="214" cy="104" r="3" fill={A} className="anim-blink" />
      <circle cx="224" cy="104" r="3" fill={A} className="anim-blink" style={{ animationDelay: "0.2s" }} />
      <circle cx="234" cy="104" r="3" fill={A} className="anim-blink" style={{ animationDelay: "0.4s" }} />
      <path d="M200 100 C180 110 190 120 182 120" fill="none" stroke={A} strokeWidth="1.2" className="anim-dash" />
    </>
  );
}

function Web() {
  return (
    <>
      <rect x="30" y="26" width="260" height="150" rx="10" fill={S} stroke={L} />
      <line x1="30" y1="46" x2="290" y2="46" stroke={L} />
      {[42, 54, 66].map((x) => <circle key={x} cx={x} cy="36" r="3" fill={L} />)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="48" y={64 + i * 34} width="160" height="8" rx="4" fill={L} />
          <rect x="48" y={78 + i * 34} width="110" height="6" rx="3" fill={L} opacity="0.6" />
          <circle cx="250" cy={74 + i * 34} r="11" fill={A} opacity="0.15" />
          <path
            d={`M244 ${74 + i * 34} l4 4 l8 -8`}
            fill="none"
            stroke={A}
            strokeWidth="2"
            strokeLinecap="round"
            className="anim-blink"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        </g>
      ))}
    </>
  );
}

function Agent() {
  const tools = ["titles", "tags", "analytics"];
  return (
    <>
      <circle cx="80" cy="100" r="30" fill={A} opacity="0.15" />
      <circle cx="80" cy="100" r="12" fill={A} className="anim-pulse" />
      {tools.map((t, i) => (
        <g key={t}>
          <line x1="110" y1="100" x2="210" y2={50 + i * 50} stroke={A} strokeWidth="1.2" className="anim-dash" />
          <rect x="210" y={36 + i * 50} width="84" height="28" rx="8" fill={S} stroke={L} />
          <text x="252" y={54 + i * 50} textAnchor="middle" fontSize="11" className="fill-ink font-mono">{t}()</text>
        </g>
      ))}
    </>
  );
}

function Power() {
  return (
    <>
      <path d={wave(100, 22, 2, 0, 320)} fill="none" stroke={A} strokeWidth="1.6" opacity="0.5" />
      <circle cx="160" cy="100" r="34" fill="none" stroke={A} strokeWidth="6" opacity="0.25" />
      <circle cx="160" cy="100" r="34" fill="none" stroke={A} strokeWidth="1.5" />
      <rect x="230" y="70" width="50" height="60" rx="8" fill={S} stroke={L} />
      <rect x="238" y="80" width="34" height="42" rx="4" fill={A} opacity="0.2" />
      <rect x="238" y="96" width="34" height="26" rx="4" fill={A} className="anim-blink" />
      <path d="M194 100 H230" stroke={A} strokeWidth="1.2" className="anim-dash" />
    </>
  );
}

function Rfid() {
  return (
    <>
      <rect x="40" y="50" width="70" height="110" rx="12" fill={S} stroke={L} />
      <rect x="52" y="64" width="46" height="30" rx="4" fill={A} opacity="0.2" />
      {[0, 0.8, 1.6].map((d) => (
        <circle key={d} cx="150" cy="100" r="30" fill="none" stroke={A} strokeWidth="1.2" className="anim-ripple" style={{ animationDelay: `${d}s` }} />
      ))}
      <rect x="210" y="70" width="80" height="54" rx="8" fill={S} stroke={A} />
      <text x="250" y="102" textAnchor="middle" fontSize="11" className="fill-muted font-mono">13.56 MHz</text>
    </>
  );
}

function Vision() {
  return (
    <>
      <rect x="30" y="40" width="120" height="110" rx="10" fill={A} opacity="0.12" />
      <path d="M40 140 L80 90 L110 120 L130 100 L145 140 Z" fill={A} opacity="0.35" />
      <circle cx="120" cy="70" r="10" fill={A} opacity="0.5" />
      <path d="M150 95 H180" stroke={A} strokeWidth="1.2" className="anim-dash" />
      <rect x="180" y="60" width="115" height="70" rx="10" fill={S} stroke={L} />
      <rect x="192" y="76" width="80" height="7" rx="3" fill={L} />
      <rect x="192" y="90" width="92" height="7" rx="3" fill={L} />
      <rect x="192" y="104" width="60" height="7" rx="3" fill={A} className="anim-blink" />
    </>
  );
}

const figures: Record<Figure, () => React.JSX.Element> = {
  eeg: Eeg,
  shrimp: Shrimp,
  code: Code,
  web: Web,
  agent: Agent,
  power: Power,
  rfid: Rfid,
  vision: Vision,
};

export default function ProjectFigure({ figure }: { figure: Figure }) {
  const F = figures[figure] ?? Vision;
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <F />
    </svg>
  );
}
