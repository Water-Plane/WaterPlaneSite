import Art from './Art';
import { at } from './at';

const BOX = '0 0 400 260';

/** A page assembling itself. */
function Web() {
  return (
    <>
      <path className="draw" pathLength={1} d="M70 62 C70 50 78 44 90 44 L312 41 C324 41 331 48 331 60 L334 200 C334 212 326 219 314 219 L88 221 C76 221 69 214 69 202 Z" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.3)} d="M70 79 C150 76 250 80 332 77" />
      <g fill="var(--ink)" stroke="none">
        <circle className="pop" style={at(0.4)} cx="91" cy="62" r="4.5" />
        <circle className="pop" style={at(0.47)} cx="107" cy="61" r="4.5" />
        <circle className="pop" style={at(0.54)} cx="123" cy="61" r="4.5" />
      </g>
      <path className="pop" style={at(0.6)} d="M94 100 L206 98 L208 150 L95 152 Z" fill="var(--clay)" />
      <path className="draw" pathLength={1} style={at(0.75)} d="M229 104 C252 102 280 105 306 103" />
      <path className="draw" pathLength={1} style={at(0.85)} d="M229 124 C248 122 268 125 288 123" />
      <path className="draw" pathLength={1} style={at(0.95)} d="M229 144 C250 142 276 145 299 143" />
      <path className="pop" style={at(1)} d="M95 170 L157 169 L158 200 L96 201 Z" fill="var(--sage)" />
      <path className="pop" style={at(1.1)} d="M174 169 L234 168 L235 199 L175 200 Z" fill="var(--sand)" />
      <path className="pop" style={at(1.2)} d="M251 168 L307 167 L309 198 L252 199 Z" fill="var(--brand-light)" />
      <g className="click"><path d="M0 0 L5 37 L15 27 L29 32 Z" fill="var(--ink)" stroke="var(--paper)" strokeWidth="2.5" /></g>
    </>
  );
}

const THREADS = [
  'M200 130 C165 122 128 104 88 66',
  'M200 130 C168 148 140 176 104 200',
  'M200 130 C196 98 206 70 203 38',
  'M200 130 C238 112 276 96 314 58',
  'M200 130 C246 138 290 158 328 188',
];

/** A chatbot answering several people at once. */
function Ai() {
  const ends = [[88, 66], [104, 200], [203, 38], [314, 58], [328, 188]];
  const fills = ['var(--sage)', 'var(--sand)', 'var(--paper)', 'var(--foam)', 'var(--lilac)'];
  return (
    <>
      {THREADS.map((d, i) => (
        <g key={d}>
          <path className="draw" style={at(0.3 + i * 0.1)} d={d} pathLength={1} />
          <path className="pulse" style={at(i * 0.7)} d={d} pathLength={1} stroke="var(--paper)" strokeWidth="7" />
        </g>
      ))}
      {ends.map(([cx, cy], i) => (
        <circle key={i} className="pop" style={at(0.7 + i * 0.1)} cx={cx} cy={cy} r={i % 2 ? 19 : 15} fill={fills[i]} />
      ))}
      <path className="pop" d="M144 128 C143 98 168 86 201 86 C235 86 259 100 258 129 C257 158 232 170 201 170 C194 170 187 169 181 168 L157 184 L162 160 C150 153 144 143 144 128 Z" fill="var(--paper)" />
      <g fill="var(--ink)" stroke="none">
        <circle className="type" style={at(0)} cx="178" cy="129" r="6.5" />
        <circle className="type" style={at(0.18)} cx="201" cy="128" r="6.5" />
        <circle className="type" style={at(0.36)} cx="224" cy="129" r="6.5" />
      </g>
    </>
  );
}

/** A dashboard with a turning gear. */
function Tools() {
  return (
    <>
      <path className="draw" pathLength={1} d="M62 60 C62 49 69 43 80 43 L290 41 C302 41 308 47 308 58 L310 202 C310 213 303 220 292 220 L81 221 C69 221 62 214 62 203 Z" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.35)} d="M87 193 C150 190 220 194 284 191" />
      {[[96, 58, 'var(--sand)'], [136, 84, 'var(--clay)'], [176, 46, 'var(--sand)'], [216, 100, 'var(--brand-light)']].map(([x, h, fill], i) => (
        <rect key={i} className="grow" style={at(0.5 + i * 0.1)} x={x as number} y={191 - (h as number)} width="25" height={h} rx="3" fill={fill as string} />
      ))}
      <path className="draw" pathLength={1} style={at(1)} d="M92 116 C112 96 128 88 146 92 C168 97 178 112 196 98 C212 86 220 72 240 66" />
      <g className="spin">
        <circle cx="300" cy="176" r="42" strokeWidth="17" strokeDasharray="16.5 16.5" strokeLinecap="butt" />
        <circle cx="300" cy="176" r="36" fill="var(--clay)" />
        <circle cx="300" cy="176" r="12" fill="var(--paper)" />
      </g>
    </>
  );
}

const CORD_A = 'M128 96 C190 70 236 104 214 140 C196 168 158 146 178 118 C200 88 250 92 288 84';
const CORD_B = 'M112 134 C120 196 190 224 262 196';
const CORD_C = 'M322 120 C330 146 322 162 304 176';

/** Separate systems passing data along shared cords. */
function Apis() {
  return (
    <>
      {[CORD_A, CORD_B, CORD_C].map((d, i) => (
        <g key={d}>
          <path className="draw" style={at(0.3 + i * 0.25)} d={d} pathLength={1} />
          <path className="pulse" style={at(i * 0.8)} d={d} pathLength={1} stroke="var(--clay)" strokeWidth="8" />
        </g>
      ))}
      <path className="pop" d="M56 66 C56 58 61 54 69 54 L119 52 C127 52 132 57 132 65 L133 122 C133 130 128 135 120 135 L69 136 C61 136 56 131 56 123 Z" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.5)} d="M76 80 C88 78 100 81 112 79 M76 97 C86 95 94 98 104 96 M76 113 C88 111 98 114 110 112" />
      <circle className="pop" style={at(0.15)} cx="318" cy="82" r="39" fill="var(--sage)" />
      <path className="draw" pathLength={1} style={at(0.7)} d="M301 83 L313 95 L336 70" />
      <path className="pop" style={at(0.3)} d="M282 160 L327 214 C330 219 328 223 322 223 L248 225 C241 225 239 220 242 215 L276 160 C278 157 280 157 282 160 Z" fill="var(--sand)" />
    </>
  );
}

/** A route across a map, with a compass finding north. */
function Consulting() {
  return (
    <>
      <g strokeWidth="2.5" opacity="0.4">
        <path className="draw" pathLength={1} d="M40 132 C36 74 92 38 146 48 C198 58 214 102 198 146 C182 192 128 224 84 206 C56 194 42 168 40 132 Z" />
        <path className="draw" pathLength={1} style={at(0.15)} d="M66 132 C64 92 102 66 140 74 C176 82 186 112 174 142 C162 174 124 194 94 182 C76 174 67 156 66 132 Z" />
        <path className="draw" pathLength={1} style={at(0.3)} d="M93 132 C93 110 114 97 134 101 C154 106 158 122 151 138 C143 155 122 164 107 157 C98 152 93 144 93 132 Z" />
      </g>
      <path className="route" d="M120 132 C150 176 196 214 244 192 C282 174 262 130 296 104" strokeWidth="4" strokeDasharray="3 12" />
      <circle className="pop" style={at(0.3)} cx="120" cy="131" r="10" fill="var(--clay)" />
      <g className="pop" style={at(1.3)}>
        <path d="M297 104 C296 82 298 60 297 38" />
        <path d="M297 39 C315 34 327 48 347 41 L345 69 C327 75 315 62 298 68 Z" fill="var(--clay)" />
      </g>
      <circle className="pop" style={at(0.5)} cx="322" cy="190" r="42" fill="var(--paper)" />
      <g className="needle">
        <path d="M322 159 L333 190 L311 190 Z" fill="var(--clay)" />
        <path d="M322 221 L333 190 L311 190 Z" fill="var(--ink)" />
      </g>
    </>
  );
}

const SCENES: Record<string, { Scene: () => React.JSX.Element; bg: string }> = {
  web: { Scene: Web, bg: 'bg-foam' },
  ai: { Scene: Ai, bg: 'bg-clay' },
  tools: { Scene: Tools, bg: 'bg-sage' },
  apis: { Scene: Apis, bg: 'bg-lilac' },
  consulting: { Scene: Consulting, bg: 'bg-sand' },
};

export default function ServiceArt({ id, className = '' }: { id: string; className?: string }) {
  const { Scene, bg } = SCENES[id];
  return (
    <div className={`flex items-center justify-center overflow-hidden ${bg} ${className}`}>
      <Art viewBox={BOX} className="h-full max-h-[340px] w-full"><Scene /></Art>
    </div>
  );
}
