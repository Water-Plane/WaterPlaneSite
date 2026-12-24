import Art from './Art';
import { at } from './at';

const ROUTE = 'M40 190 C70 120 104 92 146 104';

/** A letter on its way out of an envelope. */
export default function ContactArt() {
  return (
    <Art viewBox="0 0 400 260" className="h-full max-h-[320px] w-full">
      <path className="draw" pathLength={1} style={at(0.9)} d={ROUTE} />
      <path className="pulse" pathLength={1} d={ROUTE} strokeWidth="4.5" />
      <rect className="pop" x="33" y="190" width="14" height="14" fill="var(--ink)" />
      <path className="draw" pathLength={1} d="M130 104 L225 44 L320 104 V214 H130 Z" fill="var(--hatch)" />
      <path className="pop" style={at(0.35)} d="M150 30 H300 V170 H150 Z" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.6)} d="M168 54 H236" strokeWidth="3" />
      <path className="draw" pathLength={1} style={at(0.7)} d="M168 74 H282" />
      <path className="draw" pathLength={1} style={at(0.8)} d="M168 90 H282" />
      <path className="draw" pathLength={1} style={at(0.9)} d="M168 106 H252" />
      <path className="pop" style={at(0.5)} d="M130 104 L225 164 L320 104 V214 H130 Z" fill="var(--paper)" />
      <path className="draw" pathLength={1} style={at(0.8)} d="M130 214 L200 148 M320 214 L250 148" />
    </Art>
  );
}
