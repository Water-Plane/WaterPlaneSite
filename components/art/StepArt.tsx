import Art from './Art';
import { at } from './at';

const STEPS = [
  // Talk: two speech bubbles
  <>
    <path className="pop" style={at(0.3)} d="M40 40 H96 V76 H86 V88 L74 76 H40 Z" fill="var(--hatch)" />
    <path className="pop" d="M8 12 H68 V52 H32 L20 64 V52 H8 Z" fill="var(--paper)" />
    <path className="draw" pathLength={1} style={at(0.5)} d="M20 26 H56" />
    <path className="draw" pathLength={1} style={at(0.6)} d="M20 38 H44" />
  </>,
  // Plan: checklist
  <>
    <path className="draw" pathLength={1} d="M18 8 H86 V96 H18 Z" fill="var(--paper)" />
    <rect className="pop" style={at(0.4)} x="30" y="22" width="10" height="10" fill="var(--ink)" />
    <rect className="pop" style={at(0.55)} x="30" y="47" width="10" height="10" fill="var(--ink)" />
    <rect className="pop" style={at(0.7)} x="30" y="72" width="10" height="10" />
    <path className="draw" pathLength={1} style={at(0.5)} d="M50 27 H74" />
    <path className="draw" pathLength={1} style={at(0.65)} d="M50 52 H74" />
    <path className="draw" pathLength={1} style={at(0.8)} d="M50 77 H74" />
  </>,
  // Build: stacked blocks
  <>
    <rect className="pop" x="12" y="54" width="40" height="40" fill="var(--lines)" />
    <rect className="pop" style={at(0.2)} x="52" y="54" width="40" height="40" fill="var(--hatch)" />
    <rect className="pop" style={at(0.4)} x="32" y="14" width="40" height="40" fill="var(--paper)" />
  </>,
  // Support: a square loop
  <>
    <path className="draw" pathLength={1} d="M88 46 V90 H16 V22 H76" />
    <path className="pop" style={at(0.6)} d="M76 15 L88 22 L76 29 Z" fill="var(--ink)" />
    <rect className="pop" style={at(0.8)} x="36" y="42" width="32" height="28" fill="var(--lines)" />
  </>,
];

export default function StepArt({ index }: { index: number }) {
  return <Art viewBox="0 0 104 104" strokeWidth={1.6} className="h-20 w-20 md:h-24 md:w-24">{STEPS[index]}</Art>;
}
