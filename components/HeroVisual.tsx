"use client";
import { useEffect, useState } from "react";

// EEG traces stream into a small neural network that decodes one of four
// imagined movements, a nod to the motor-imagery BCI project.
const W = 160; // one period of each trace, in px
const channels = [
  { y: 120, f: [1, 3, 7], a: [6, 4, 3] },
  { y: 175, f: [2, 5, 9], a: [5, 5, 2] },
  { y: 230, f: [1, 4, 11], a: [7, 3, 2] },
  { y: 285, f: [3, 6, 8], a: [4, 4, 3] },
];

function trace(y: number, f: number[], a: number[]) {
  const pts: string[] = [];
  for (let x = 0; x <= W * 2; x += 2) {
    const t = (x / W) * Math.PI * 2;
    const v = a[0] * Math.sin(f[0] * t) + a[1] * Math.sin(f[1] * t + 1) + a[2] * Math.sin(f[2] * t + 2);
    pts.push(`${x},${(y + v).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
}

const inputs = channels.map((c) => ({ x: 220, y: c.y }));
const hidden = [95, 150, 205, 260, 315].map((y) => ({ x: 320, y }));
const outputs = [
  { y: 120, label: "left hand" },
  { y: 175, label: "right hand" },
  { y: 230, label: "feet" },
  { y: 285, label: "tongue" },
].map((o) => ({ x: 420, ...o }));

export default function HeroVisual() {
  const [active, setActive] = useState(1);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % outputs.length), 2400);
    return () => clearInterval(id);
  }, []);

  const edges: { x1: number; y1: number; x2: number; y2: number }[] = [];
  inputs.forEach((i) => hidden.forEach((h) => edges.push({ x1: i.x, y1: i.y, x2: h.x, y2: h.y })));
  hidden.forEach((h) => outputs.forEach((o) => edges.push({ x1: h.x, y1: h.y, x2: o.x, y2: o.y })));

  return (
    <svg viewBox="0 0 540 400" className="h-auto w-full" role="img" aria-label="EEG signals decoded by a neural network">
      <defs>
        <clipPath id="eeg-clip">
          <rect x="20" y="80" width={W} height="240" />
        </clipPath>
        <linearGradient id="eeg-fade" x1="0" x2="1">
          <stop offset="0" stopColor="var(--bg)" stopOpacity="1" />
          <stop offset="0.25" stopColor="var(--bg)" stopOpacity="0" />
        </linearGradient>
      </defs>

      <text x="20" y="62" className="fill-muted font-mono" fontSize="13">EEG · 4 channels</text>
      <text x="300" y="62" className="fill-muted font-mono" fontSize="13">decoder</text>

      <g clipPath="url(#eeg-clip)">
        <g className="anim-scroll" style={{ ["--shift" as string]: `-${W}px` }}>
          {channels.map((c, i) => (
            <path
              key={i}
              d={trace(c.y, c.f, c.a)}
              transform="translate(20 0)"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinejoin="round"
              opacity={0.85}
            />
          ))}
        </g>
        <rect x="20" y="80" width={W} height="240" fill="url(#eeg-fade)" />
      </g>

      {channels.map((c, i) => (
        <line
          key={i}
          x1={20 + W}
          y1={c.y}
          x2={inputs[i].x - 8}
          y2={c.y}
          stroke="var(--accent)"
          strokeWidth="1.2"
          className="anim-dash"
          opacity={0.6}
        />
      ))}

      <g stroke="var(--line)" strokeWidth="1">
        {edges.map((e, i) => (
          <line key={i} {...e} />
        ))}
      </g>

      {/* travelling signals */}
      {edges
        .filter((_, i) => i % 3 === 0)
        .map((e, i) => (
          <circle key={i} r="2.2" fill="var(--accent)" opacity="0.8">
            <animateMotion
              dur={`${1.6 + (i % 5) * 0.25}s`}
              begin={`${(i % 7) * 0.3}s`}
              repeatCount="indefinite"
              path={`M${e.x1},${e.y1} L${e.x2},${e.y2}`}
            />
          </circle>
        ))}

      {[...inputs, ...hidden].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="9" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <circle
            cx={n.x}
            cy={n.y}
            r="4"
            fill="var(--accent)"
            className="anim-pulse"
            style={{ animationDelay: `${(i % 5) * 0.35}s` }}
          />
        </g>
      ))}

      {outputs.map((o, i) => {
        const on = i === active;
        return (
          <g key={o.label}>
            <circle
              cx={o.x}
              cy={o.y}
              r="10"
              fill={on ? "var(--accent)" : "var(--surface)"}
              stroke="var(--accent)"
              strokeWidth="1.5"
              style={{ transition: "fill 400ms" }}
            />
            <text
              x={o.x + 18}
              y={o.y + 4}
              fontSize="14"
              className={on ? "fill-ink font-semibold" : "fill-muted"}
              style={{ transition: "fill 400ms" }}
            >
              {o.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
