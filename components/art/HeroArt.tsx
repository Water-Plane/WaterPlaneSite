import Art from './Art';
import { at } from './at';

/** One seamless wave layer: repeats every `period`, wide enough to drift by one period. */
function wave(y: number, amp: number, period: number) {
  let d = `M${-period} ${y}`;
  for (let x = -period; x < 1120 + period; x += period) {
    d += ` C${x + period * 0.18} ${y - amp} ${x + period * 0.32} ${y - amp} ${x + period / 2} ${y}`;
    d += ` S${x + period * 0.82} ${y + amp} ${x + period} ${y}`;
  }
  return `${d} V440 H${-period} Z`;
}

// Keep in step with the offset-path in art.css
const FLIGHT = 'M190 230 C300 110 460 36 556 70 C618 94 606 146 558 142 C502 136 520 62 640 48 C760 36 880 70 960 120';

const drift = (shift: number, seconds: number) => ({ '--shift': `${shift}px`, '--t': `${seconds}s` }) as React.CSSProperties;

/**
 * A web page sails across the water while a paper plane loops overhead.
 * The page, sun and loop stay within x 350-770, the part visible on narrow screens.
 */
export default function HeroArt() {
  return (
    <Art viewBox="0 0 1120 420" slice strokeWidth={1.5} className="h-[300px] w-full sm:h-[340px] md:aspect-[1120/420] md:h-auto">
      <circle className="pop" style={at(0.1)} cx="706" cy="204" r="54" fill="var(--lines)" />

      <path className="fade" style={at(0.9)} d={FLIGHT} strokeWidth="1.2" strokeDasharray="4 6" />
      <g className="fly">
        <path d="M22 0 L-16 -14 L-8 0 L-16 14 Z" fill="var(--paper)" />
        <path d="M-8 0 H22 L-16 14 Z" fill="var(--hatch)" />
      </g>

      <path className="drift" style={drift(320, 24)} d={wave(306, 11, 320)} fill="var(--light)" />

      <g className="bob">
        <path className="draw" pathLength={1} style={at(0.2)} d="M424 350 V160 H640 V350 Z" fill="var(--paper)" />
        <path className="draw" pathLength={1} style={at(0.5)} d="M424 184 H640" />
        <g strokeWidth="1.2">
          <rect className="pop" style={at(0.7)} x="434" y="168" width="8" height="8" />
          <rect className="pop" style={at(0.76)} x="448" y="168" width="8" height="8" />
          <rect className="pop" style={at(0.82)} x="462" y="168" width="8" height="8" />
        </g>
        <rect className="pop" style={at(0.9)} x="442" y="202" width="88" height="62" fill="var(--hatch)" />
        <path className="draw" pathLength={1} style={at(1)} d="M548 205 H622" strokeWidth="3" />
        <path className="draw" pathLength={1} style={at(1.1)} d="M548 221 H622" />
        <path className="draw" pathLength={1} style={at(1.2)} d="M548 233 H602" />
        <rect className="pop" style={at(1.3)} x="548" y="248" width="44" height="16" fill="var(--ink)" />
        <path className="draw" pathLength={1} style={at(1.4)} d="M442 280 H622" />
      </g>

      <path className="drift" style={drift(280, 20)} d={wave(330, 10, 280)} fill="var(--lines)" />
      <path className="drift" style={drift(360, 17)} d={wave(366, 11, 360)} fill="var(--dense)" />
    </Art>
  );
}
