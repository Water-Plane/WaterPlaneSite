import Art from './Art';

const line = (y: number) => {
  let d = `M-160 ${y}`;
  for (let x = -160; x < 1280; x += 160) d += ` C${x + 45} ${y - 16} ${x + 67} ${y - 16} ${x + 80} ${y} S${x + 125} ${y + 16} ${x + 160} ${y}`;
  return d;
};

/** Moving water along the bottom edge of a panel. */
export default function WaveLine() {
  return (
    <Art viewBox="0 0 1120 120" slice className="h-[120px] w-full">
      {[24, 54, 84].map((y, i) => (
        <path key={y} className="drift" style={{ '--shift': '160px', '--t': `${9 - i * 2}s` } as React.CSSProperties} d={line(y)} stroke="var(--foam)" strokeWidth="3" opacity={0.35 + i * 0.25} />
      ))}
    </Art>
  );
}
