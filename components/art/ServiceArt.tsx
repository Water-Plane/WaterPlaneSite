import Art from './Art';
import { at } from './at';

/** A page assembling itself. */
function Web() {
  return (
    <>
      <path className="draw" pathLength={1} d="M80 45 H320 V215 H80 Z" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.3)} d="M80 65 H320" />
      <rect className="pop" style={at(0.45)} x="89" y="52" width="6" height="6" />
      <rect className="pop" style={at(0.5)} x="100" y="52" width="6" height="6" />
      <rect className="pop" style={at(0.55)} x="111" y="52" width="6" height="6" />
      <rect className="pop" style={at(0.6)} x="96" y="81" width="104" height="54" fill="var(--lines)" />
      <path className="draw" pathLength={1} style={at(0.75)} d="M216 86 H304" strokeWidth="3" />
      <path className="draw" pathLength={1} style={at(0.85)} d="M216 101 H304" />
      <path className="draw" pathLength={1} style={at(0.95)} d="M216 112 H284" />
      <rect className="pop" style={at(1.05)} x="216" y="123" width="36" height="12" fill="var(--ink)" />
      <rect className="pop" style={at(1.1)} x="96" y="151" width="60" height="48" fill="var(--hatch)" />
      <rect className="pop" style={at(1.2)} x="170" y="151" width="60" height="48" fill="var(--dots)" />
      <rect className="pop" style={at(1.3)} x="244" y="151" width="60" height="48" fill="var(--light)" />
      <g className="click"><path d="M0 0 V18 L5 13.5 H12.5 Z" fill="var(--ink)" stroke="var(--paper)" /></g>
    </>
  );
}

const ROWS = [60, 130, 200];
const FILLS = ['var(--hatch)', 'var(--paper)', 'var(--lines)', 'var(--paper)', 'var(--dots)', 'var(--paper)'];
const THREADS = [144, 256].flatMap((x) =>
  ROWS.map((y) => {
    const dir = x < 200 ? -1 : 1;
    return y === 130 ? `M${x} 130 H${x + dir * 60}` : `M${x} 130 H${x + dir * 30} V${y} H${x + dir * 60}`;
  })
);
const ENDS = [70, 330].flatMap((x) => ROWS.map((y) => [x, y]));

/** A chatbot answering several people at once. */
function Ai() {
  return (
    <>
      {THREADS.map((d, i) => (
        <g key={d}>
          <path className="draw" pathLength={1} style={at(0.3 + i * 0.08)} d={d} />
          <path className="pulse" pathLength={1} style={at(i * 0.75)} d={d} strokeWidth="4.5" />
        </g>
      ))}
      {ENDS.map(([x, y], i) => (
        <rect key={i} className="pop" style={at(0.7 + i * 0.08)} x={x - 14} y={y - 14} width="28" height="28" fill={FILLS[i]} />
      ))}
      <path className="pop" d="M144 98 H256 V162 H180 L164 178 V162 H144 Z" fill="var(--paper)" />
      <g fill="var(--ink)" stroke="none">
        <circle className="type" style={at(0)} cx="182" cy="131" r="4" />
        <circle className="type" style={at(0.2)} cx="200" cy="131" r="4" />
        <circle className="type" style={at(0.4)} cx="218" cy="131" r="4" />
      </g>
    </>
  );
}

const BARS: [number, number, string][] = [[100, 48, 'var(--hatch)'], [140, 74, 'var(--lines)'], [180, 40, 'var(--dots)'], [220, 92, 'var(--dense)']];
const POINTS = [[111, 132], [151, 106], [191, 124], [231, 88]];

/** Outline of a 12-tooth gear centred on 0,0. */
const GEAR = (() => {
  const p = (r: number, deg: number) => `${(r * Math.cos((deg * Math.PI) / 180)).toFixed(2)} ${(r * Math.sin((deg * Math.PI) / 180)).toFixed(2)}`;
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30);
  return `M${teeth.map((a) => `${p(28, a - 8)} L${p(34, a - 5)} L${p(34, a + 5)} L${p(28, a + 8)}`).join(' L')} Z`;
})();

/** A dashboard with a turning gear. */
function Dashboard() {
  return (
    <>
      <path className="draw" pathLength={1} d="M70 45 H300 V215 H70 Z" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.3)} d="M70 65 H300" />
      <path className="draw" pathLength={1} style={at(0.4)} d="M90 195 H262" />
      {BARS.map(([x, h, fill], i) => (
        <rect key={x} className="grow" style={at(0.5 + i * 0.1)} x={x} y={195 - h} width="22" height={h} fill={fill} />
      ))}
      <path className="draw" pathLength={1} style={at(1)} d={`M${POINTS.map((pt) => pt.join(' ')).join(' L')}`} />
      <g fill="var(--paper)">
        {POINTS.map(([x, y], i) => <circle key={x} className="pop" style={at(1.1 + i * 0.1)} cx={x} cy={y} r="2.6" />)}
      </g>
      <g transform="translate(300 180)">
        <path className="spin" d={GEAR} fill="var(--paper)" />
        <circle r="19" fill="var(--light)" />
        <circle r="6" fill="var(--paper)" />
      </g>
    </>
  );
}

const CLIPS: [number, number, number, string][] = [[80, 190, 72, 'var(--hatch)'], [156, 190, 100, 'var(--lines)'], [260, 190, 60, 'var(--dots)'], [80, 208, 124, 'var(--light)'], [208, 208, 112, 'var(--dense)']];

/** A video frame above an editing timeline with a moving playhead. */
function Content() {
  return (
    <>
      <path className="draw" pathLength={1} d="M80 35 H320 V165 H80 Z" fill="var(--paper)" />
      <circle className="pop" style={at(0.35)} cx="272" cy="70" r="15" fill="var(--lines)" />
      <path className="draw" pathLength={1} style={at(0.5)} d="M80 165 L140 90 L200 165 Z" fill="var(--hatch)" />
      <path className="draw" pathLength={1} style={at(0.65)} d="M170 165 L238 108 L306 165 Z" fill="var(--light)" />
      <circle className="pop" style={at(0.9)} cx="200" cy="100" r="22" fill="var(--paper)" />
      <path className="pop" style={at(1)} d="M194 90 L210 100 L194 110 Z" fill="var(--ink)" />
      {CLIPS.map(([x, y, w, fill], i) => (
        <rect key={`${x}-${y}`} className="pop" style={at(0.8 + i * 0.1)} x={x} y={y} width={w} height="14" fill={fill} />
      ))}
      <g className="scrub">
        <path d="M0 182 V228" stroke="var(--paper)" strokeWidth="5" />
        <path d="M0 180 V228" strokeWidth="2" />
        <path d="M-5 174 H5 V179 L0 184 L-5 179 Z" fill="var(--ink)" />
      </g>
    </>
  );
}

const SCENES: Record<string, () => React.JSX.Element> = { web: Web, ai: Ai, marketing: Dashboard, content: Content };

export default function ServiceArt({ id, className = '' }: { id: string; className?: string }) {
  const Scene = SCENES[id];
  return (
    <div className={`flex items-center justify-center overflow-hidden ${className}`}>
      <Art viewBox="0 0 400 260" className="h-full max-h-[350px] w-full"><Scene /></Art>
    </div>
  );
}
