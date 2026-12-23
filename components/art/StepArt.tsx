import Art from './Art';
import { at } from './at';

const STEPS = [
  // Talk: two speech bubbles
  <>
    <path className="draw" pathLength={1} d="M10 34 C9 18 24 12 42 12 C60 12 72 20 71 35 C70 49 58 56 42 56 L24 66 L27 53 C16 50 10 43 10 34 Z" fill="var(--foam)" />
    <path className="draw" pathLength={1} style={at(0.5)} d="M80 42 C92 45 98 53 97 63 C96 71 91 77 84 80 L87 92 L71 83 C60 84 51 80 46 73" />
  </>,
  // Plan: checklist
  <>
    <path className="draw" pathLength={1} d="M22 16 C22 12 25 10 29 10 L78 9 C82 9 85 12 85 16 L86 86 C86 90 83 93 79 93 L29 94 C25 94 22 91 22 87 Z" fill="var(--sand)" />
    <path className="draw" pathLength={1} style={at(0.5)} d="M33 32 L38 37 L46 27 M55 32 C61 31 67 33 74 32" />
    <path className="draw" pathLength={1} style={at(0.75)} d="M33 53 L38 58 L46 48 M55 53 C61 52 67 54 74 53" />
    <path className="draw" pathLength={1} style={at(1)} d="M33 74 L38 79 L46 69 M55 74 C61 73 67 75 74 74" />
  </>,
  // Build: stacked blocks
  <>
    <path className="pop" d="M10 58 L48 57 L49 92 L11 93 Z" fill="var(--clay)" />
    <path className="pop" style={at(0.25)} d="M54 57 L92 56 L93 91 L55 92 Z" fill="var(--sage)" />
    <path className="pop" style={at(0.5)} d="M32 17 L70 15 L71 51 L33 52 Z" fill="var(--paper)" />
  </>,
  // Support: a hand-drawn loop
  <>
    <path className="draw" pathLength={1} d="M84 38 C76 18 52 11 34 22 C15 34 11 60 26 77 C41 93 68 91 80 75" />
    <path className="draw" pathLength={1} style={at(0.6)} d="M89 18 L85 40 L64 35" />
    <path className="pop" style={at(0.8)} d="M50 68 C38 60 33 53 36 46 C39 40 47 41 50 48 C54 40 62 41 64 47 C66 54 61 61 50 68 Z" fill="var(--clay)" />
  </>,
];

export default function StepArt({ index }: { index: number }) {
  return <Art viewBox="0 0 104 104" className="h-20 w-20">{STEPS[index]}</Art>;
}
