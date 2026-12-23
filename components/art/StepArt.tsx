import Art from './Art';
import { at } from './at';

const STEPS = [
  // Talk: two speech bubbles
  <>
    <path className="pop" style={at(0.4)} d="M46 40 H98 V78 H88 V94 L70 78 H46 Z" fill="var(--ink)" />
    <path className="pop" d="M6 8 H72 V50 H34 L18 66 V50 H6 Z" fill="var(--paper)" />
    <path className="draw" pathLength={1} style={at(0.6)} d="M20 23 H58 M20 36 H46" />
  </>,
  // Plan: checklist
  <>
    <path className="draw" pathLength={1} d="M16 6 H88 V98 H16 Z" fill="var(--paper)" />
    <rect className="pop" style={at(0.4)} x="28" y="20" width="14" height="14" fill="var(--ink)" />
    <rect className="pop" style={at(0.6)} x="28" y="45" width="14" height="14" fill="var(--ink)" />
    <rect className="pop" style={at(0.8)} x="28" y="70" width="14" height="14" fill="var(--hatch)" />
    <path className="draw" pathLength={1} style={at(0.7)} d="M52 27 H76 M52 52 H76 M52 77 H76" />
  </>,
  // Build: stacked blocks
  <>
    <rect className="pop" x="6" y="54" width="44" height="44" fill="var(--ink)" />
    <rect className="pop" style={at(0.25)} x="54" y="54" width="44" height="44" fill="var(--hatch)" />
    <rect className="pop" style={at(0.5)} x="30" y="6" width="44" height="44" fill="var(--paper)" />
  </>,
  // Support: a square loop
  <>
    <path className="draw" pathLength={1} d="M88 44 V92 H12 V20 H74" strokeWidth="6" />
    <path className="pop" style={at(0.7)} d="M70 4 L92 20 L70 36 Z" fill="var(--ink)" />
    <rect className="pop" style={at(0.9)} x="34" y="42" width="32" height="28" fill="var(--lines)" />
  </>,
];

export default function StepArt({ index }: { index: number }) {
  return <Art viewBox="0 0 104 104" className="h-24 w-24">{STEPS[index]}</Art>;
}
