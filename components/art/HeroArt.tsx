import Art from './Art';
import { at } from './at';

/** One seamless wave layer: repeats every `period`, wide enough to drift by one period. */
function wave(y: number, amp: number, period: number) {
  let d = `M${-period} ${y}`;
  for (let x = -period; x < 1120 + period; x += period) {
    d += ` C${x + period * 0.28} ${y - amp} ${x + period * 0.42} ${y - amp} ${x + period / 2} ${y}`;
    d += ` S${x + period * 0.78} ${y + amp} ${x + period} ${y}`;
  }
  return `${d} V520 H${-period} Z`;
}

const FLIGHT = 'M215 250 C330 120 470 90 560 150 C640 205 590 290 520 262 C450 232 520 110 650 92 C740 80 815 96 880 122';

/** A web page sails across the water while a paper plane loops overhead. */
export default function HeroArt() {
  return (
    <Art viewBox="0 0 1120 480" slice className="h-[380px] w-full md:aspect-[1120/480] md:h-auto">
      <circle className="pop" style={at(0.1)} cx="790" cy="215" r="110" fill="var(--lines)" stroke="none" />

      <path className="fade" style={at(1.2)} d={FLIGHT} strokeDasharray="10 9" />
      <g className="fly">
        <path d="M44 0 L-32 -31 L-16 0 L-32 31 Z" fill="var(--paper)" />
        <path d="M-16 0 L44 0 L-32 31 Z" fill="var(--ink)" />
      </g>

      <path className="drift" style={{ '--shift': '320px', '--t': '16s' } as React.CSSProperties} d={wave(350, 26, 320)} fill="var(--light)" />

      <g className="bob">
        <path className="draw" pathLength={1} style={at(0.2)} d="M400 376 V200 H664 V376 Z" fill="var(--paper)" />
        <path className="pop" style={at(0.6)} d="M400 200 H664 V236 H400 Z" fill="var(--ink)" />
        <g fill="var(--paper)" stroke="none">
          <rect className="pop" style={at(0.8)} x="414" y="212" width="12" height="12" />
          <rect className="pop" style={at(0.88)} x="434" y="212" width="12" height="12" />
          <rect className="pop" style={at(0.96)} x="454" y="212" width="12" height="12" />
        </g>
        <rect className="pop" style={at(1)} x="424" y="260" width="104" height="72" fill="var(--hatch)" />
        <path className="draw" pathLength={1} style={at(1.1)} d="M548 264 H640" strokeWidth="8" />
        <path className="draw" pathLength={1} style={at(1.2)} d="M548 286 H616" />
        <rect className="pop" style={at(1.35)} x="548" y="306" width="68" height="26" fill="var(--ink)" />
      </g>

      <path className="drift" style={{ '--shift': '280px', '--t': '12s' } as React.CSSProperties} d={wave(378, 22, 280)} fill="var(--dense)" />
      <path className="drift" style={{ '--shift': '360px', '--t': '10s' } as React.CSSProperties} d={wave(420, 24, 360)} fill="var(--ink)" stroke="var(--paper)" />
    </Art>
  );
}
