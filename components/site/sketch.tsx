import { cn } from "@/lib/utils";

/** Deterministic pseudo-random numbers from a string, so a sketch never changes between renders. */
function seeded(key: string) {
  let h = 2166136261;
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

type Kind = "line" | "bars" | "scatter" | "text" | "dashboard";

function kindFor(title: string): Kind {
  const t = title.toLowerCase();
  if (/stock|time|price/.test(t)) return "line";
  if (/keyword|nlp|text/.test(t)) return "text";
  if (/synthetic|model building/.test(t)) return "scatter";
  if (/dashboard|sales|co₂ impact/.test(t)) return "dashboard";
  return "bars";
}

const CLAY = "#D66A3E";
const OCHRE = "#E2AE52";
const SAGE = "#A3B18F";
const BONE = "rgba(239,230,214,0.5)";
const FAINT = "rgba(239,230,214,0.12)";

/**
 * A small hand-plotted chart standing in for a notebook that has no screenshot.
 * The shape follows what the notebook is about: a price series, bars, a scatter, marked-up text.
 */
export function Sketch({ title, className }: { title: string; className?: string }) {
  const rnd = seeded(title);
  const kind = kindFor(title);
  const W = 320;
  const H = 200;

  const grid = Array.from({ length: 5 }).map((_, i) => (
    <line key={i} x1="20" x2={W - 14} y1={30 + i * 35} y2={30 + i * 35} stroke={FAINT} strokeWidth="1" />
  ));

  let body: React.ReactNode = null;

  if (kind === "line") {
    let y = 120;
    const pts = Array.from({ length: 48 }).map((_, i) => {
      y = Math.min(170, Math.max(36, y + (rnd() - 0.47) * 16));
      return `${20 + i * 6.2},${y.toFixed(1)}`;
    });
    const last = pts[pts.length - 1].split(",");
    body = (
      <>
        <polyline points={`20,175 ${pts.join(" ")} ${last[0]},175`} fill={CLAY} fillOpacity="0.12" stroke="none" />
        <polyline points={pts.join(" ")} fill="none" stroke={CLAY} strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx={last[0]} cy={last[1]} r="3.5" fill={OCHRE} />
      </>
    );
  } else if (kind === "bars") {
    body = Array.from({ length: 12 }).map((_, i) => {
      const h = 30 + rnd() * 120;
      return <rect key={i} x={26 + i * 24} y={175 - h} width="14" height={h} fill={i % 4 === 3 ? CLAY : BONE} fillOpacity={i % 4 === 3 ? 0.9 : 0.35} rx="1" />;
    });
  } else if (kind === "scatter") {
    body = (
      <>
        {Array.from({ length: 70 }).map((_, i) => {
          const x = 24 + rnd() * 280;
          const y = 170 - (x - 24) * 0.42 + (rnd() - 0.5) * 60;
          return <circle key={i} cx={x} cy={Math.min(172, Math.max(34, y))} r="2.4" fill={i % 7 === 0 ? CLAY : SAGE} fillOpacity="0.75" />;
        })}
        <line x1="24" y1="168" x2="304" y2="50" stroke={OCHRE} strokeWidth="1.6" strokeDasharray="5 4" />
      </>
    );
  } else if (kind === "text") {
    body = Array.from({ length: 8 }).map((_, i) => {
      const words = 3 + Math.floor(rnd() * 4);
      let x = 24;
      return (
        <g key={i}>
          {Array.from({ length: words }).map((__, j) => {
            const w = 18 + rnd() * 40;
            const hit = rnd() > 0.82;
            const el = <rect key={j} x={x} y={34 + i * 18} width={w} height="7" rx="2" fill={hit ? OCHRE : BONE} fillOpacity={hit ? 0.95 : 0.3} />;
            x += w + 7;
            return x < W - 20 ? el : null;
          })}
        </g>
      );
    });
  } else {
    let y = 110;
    const pts = Array.from({ length: 16 }).map((_, i) => {
      y = Math.min(150, Math.max(60, y + (rnd() - 0.5) * 30));
      return `${30 + i * 18},${y.toFixed(1)}`;
    });
    body = (
      <>
        {Array.from({ length: 8 }).map((_, i) => {
          const h = 20 + rnd() * 60;
          return <rect key={i} x={30 + i * 36} y={175 - h} width="22" height={h} fill={SAGE} fillOpacity="0.45" rx="1" />;
        })}
        <polyline points={pts.join(" ")} fill="none" stroke={CLAY} strokeWidth="1.8" />
        <rect x="24" y="16" width="64" height="9" rx="2" fill={BONE} fillOpacity="0.4" />
        <rect x="236" y="14" width="60" height="14" rx="3" fill={OCHRE} fillOpacity="0.85" />
      </>
    );
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={cn("h-full w-full bg-paper-3", className)} aria-hidden>
      {grid}
      {body}
    </svg>
  );
}
