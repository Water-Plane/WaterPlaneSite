import Art from './Art';
import { at } from './at';

/** A page assembling itself. */
function Web() {
  return (
    <>
      <path className="draw" pathLength={1} d="M66 38 H334 V222 H66 Z" fill="var(--paper)" />
      <path className="pop" style={at(0.3)} d="M66 38 H334 V72 H66 Z" fill="var(--ink)" />
      <g fill="var(--paper)" stroke="none">
        <rect className="pop" style={at(0.4)} x="80" y="50" width="10" height="10" />
        <rect className="pop" style={at(0.47)} x="97" y="50" width="10" height="10" />
        <rect className="pop" style={at(0.54)} x="114" y="50" width="10" height="10" />
      </g>
      <rect className="pop" style={at(0.6)} x="90" y="94" width="116" height="56" fill="var(--lines)" />
      <path className="draw" pathLength={1} style={at(0.75)} d="M226 99 H310" strokeWidth="8" />
      <path className="draw" pathLength={1} style={at(0.85)} d="M226 122 H290" />
      <path className="draw" pathLength={1} style={at(0.95)} d="M226 144 H302" />
      <rect className="pop" style={at(1)} x="90" y="170" width="62" height="32" fill="var(--hatch)" />
      <rect className="pop" style={at(1.1)} x="169" y="170" width="62" height="32" fill="var(--dots)" />
      <rect className="pop" style={at(1.2)} x="248" y="170" width="62" height="32" fill="var(--ink)" />
      <g className="click"><path d="M0 0 V44 L12 33 H30 Z" fill="var(--ink)" stroke="var(--paper)" strokeWidth="3" /></g>
    </>
  );
}

const THREADS = ['M200 128 L84 62', 'M200 128 L98 206', 'M200 128 V36', 'M200 128 L318 56', 'M200 128 L326 194'];
const ENDS = [[84, 62], [98, 206], [200, 36], [318, 56], [326, 194]];
const FILLS = ['var(--hatch)', 'var(--ink)', 'var(--paper)', 'var(--dots)', 'var(--lines)'];

/** A chatbot answering several people at once. */
function Ai() {
  return (
    <>
      {THREADS.map((d, i) => (
        <g key={d}>
          <path className="draw" pathLength={1} style={at(0.3 + i * 0.1)} d={d} />
          <path className="pulse" pathLength={1} style={at(i * 0.7)} d={d} strokeWidth="14" />
        </g>
      ))}
      {ENDS.map(([x, y], i) => (
        <rect key={i} className="pop" style={at(0.7 + i * 0.1)} x={x - 19} y={y - 19} width="38" height="38" fill={FILLS[i]} />
      ))}
      <path className="pop" d="M138 88 H262 V168 H190 L158 196 V168 H138 Z" fill="var(--paper)" />
      <g fill="var(--ink)" stroke="none">
        <rect className="type" style={at(0)} x="165" y="121" width="14" height="14" />
        <rect className="type" style={at(0.18)} x="193" y="121" width="14" height="14" />
        <rect className="type" style={at(0.36)} x="221" y="121" width="14" height="14" />
      </g>
    </>
  );
}

const BARS: [number, number, string][] = [[88, 58, 'var(--hatch)'], [130, 88, 'var(--ink)'], [172, 46, 'var(--dots)'], [214, 104, 'var(--lines)']];

/** A dashboard with a turning gear. */
function Tools() {
  return (
    <>
      <path className="draw" pathLength={1} d="M58 38 H310 V222 H58 Z" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.35)} d="M80 194 H288" />
      {BARS.map(([x, h, fill], i) => (
        <rect key={x} className="grow" style={at(0.5 + i * 0.1)} x={x} y={194 - h} width="28" height={h} fill={fill} />
      ))}
      <path className="draw" pathLength={1} style={at(1)} d="M84 112 L144 82 L186 118 L242 62" />
      <g className="spin">
        <circle cx="304" cy="176" r="44" strokeWidth="20" strokeDasharray="17.28 17.28" />
        <circle cx="304" cy="176" r="37" fill="var(--paper)" />
        <circle cx="304" cy="176" r="14" fill="var(--ink)" />
      </g>
    </>
  );
}

const CORDS = ['M130 92 H206 V148 H238 V82 H282', 'M92 132 V198 H262', 'M318 118 V176'];

/** Separate systems passing data along shared lines. */
function Apis() {
  return (
    <>
      {CORDS.map((d, i) => (
        <g key={d}>
          <path className="draw" pathLength={1} style={at(0.3 + i * 0.25)} d={d} />
          <path className="pulse" pathLength={1} style={at(i * 0.8)} d={d} strokeWidth="14" />
        </g>
      ))}
      <rect className="pop" x="50" y="48" width="84" height="84" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.5)} d="M68 72 H116" strokeWidth="8" />
      <path className="draw" pathLength={1} style={at(0.6)} d="M68 92 H104" />
      <path className="draw" pathLength={1} style={at(0.7)} d="M68 110 H116" />
      <circle className="pop" style={at(0.15)} cx="318" cy="82" r="40" fill="var(--ink)" />
      <path className="draw" pathLength={1} style={at(0.7)} d="M299 83 L313 97 L338 68" stroke="var(--paper)" strokeWidth="7" />
      <path className="pop" style={at(0.3)} d="M318 150 L364 226 H272 Z" fill="var(--hatch)" />
    </>
  );
}

/** A route across a map, with a compass finding north. */
function Consulting() {
  return (
    <>
      <circle className="pop" cx="118" cy="128" r="88" fill="var(--light)" />
      <circle className="pop" style={at(0.15)} cx="118" cy="128" r="58" fill="var(--paper)" />
      <circle className="pop" style={at(0.3)} cx="118" cy="128" r="30" fill="var(--hatch)" />
      <path className="route" d="M118 128 V204 H236 V104 H300" strokeWidth="5" strokeDasharray="9 6" />
      <rect className="pop" style={at(0.4)} x="107" y="117" width="22" height="22" fill="var(--ink)" />
      <g className="pop" style={at(1.3)}>
        <path d="M300 110 V32" />
        <path d="M300 34 H356 L342 52 L356 70 H300 Z" fill="var(--ink)" />
      </g>
      <circle className="pop" style={at(0.5)} cx="320" cy="186" r="44" fill="var(--paper)" />
      <g className="needle">
        <path d="M320 152 L332 186 H308 Z" fill="var(--paper)" />
        <path d="M320 220 L332 186 H308 Z" fill="var(--ink)" />
      </g>
    </>
  );
}

const SCENES: Record<string, () => React.JSX.Element> = { web: Web, ai: Ai, tools: Tools, apis: Apis, consulting: Consulting };

export default function ServiceArt({ id, className = '' }: { id: string; className?: string }) {
  const Scene = SCENES[id];
  return (
    <div className={`flex items-center justify-center overflow-hidden ${className}`}>
      <Art viewBox="0 0 400 260" className="h-full max-h-[380px] w-full"><Scene /></Art>
    </div>
  );
}
