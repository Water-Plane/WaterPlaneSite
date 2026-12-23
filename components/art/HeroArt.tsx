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
    <Art viewBox="0 0 1120 480" slice className="h-[360px] w-full md:h-auto md:aspect-[1120/480]">
      <circle className="pop" style={at(0.1)} cx="770" cy="205" r="92" fill="var(--clay)" stroke="none" />

      <path className="fade" style={at(1.2)} d={FLIGHT} strokeWidth="3" strokeDasharray="2 13" />
      <g className="fly">
        <path d="M34 0 L-26 -25 L-13 0 L-26 25 Z" fill="var(--paper)" />
        <path d="M34 0 L-13 0" />
      </g>

      <path className="drift" style={{ '--shift': '320px', '--t': '16s' } as React.CSSProperties} d={wave(350, 26, 320)} fill="var(--foam)" />

      <g className="bob">
        <path className="draw" pathLength={1} style={at(0.2)} d="M402 372 C404 330 401 270 403 226 C403 214 411 207 423 207 L640 204 C653 204 660 211 660 223 C662 270 659 330 661 374 Z" fill="var(--paper)" />
        <path className="draw" pathLength={1} style={at(0.6)} d="M404 242 C480 239 580 243 660 240" />
        <g fill="var(--ink)" stroke="none">
          <circle className="pop" style={at(0.8)} cx="424" cy="225" r="5" />
          <circle className="pop" style={at(0.88)} cx="441" cy="225" r="5" />
          <circle className="pop" style={at(0.96)} cx="458" cy="224" r="5" />
        </g>
        <path className="pop" style={at(1)} d="M427 266 L525 263 L527 330 L428 332 Z" fill="var(--sage)" />
        <path className="draw" pathLength={1} style={at(1.1)} d="M550 271 C578 269 606 272 634 270" />
        <path className="draw" pathLength={1} style={at(1.2)} d="M550 292 C574 290 596 293 616 291" />
        <path className="pop" style={at(1.35)} d="M551 313 L612 311 L613 333 L552 334 Z" fill="var(--ink)" />
      </g>

      <path className="drift" style={{ '--shift': '280px', '--t': '12s' } as React.CSSProperties} d={wave(378, 22, 280)} fill="var(--brand-light)" />
      <path className="drift" style={{ '--shift': '360px', '--t': '10s' } as React.CSSProperties} d={wave(420, 24, 360)} fill="var(--brand)" />
    </Art>
  );
}
