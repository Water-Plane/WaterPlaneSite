import Art from './Art';

const line = (y: number) => {
  let d = `M-160 ${y}`;
  for (let x = -160; x < 1280; x += 160) d += ` C${x + 29} ${y - 10} ${x + 51} ${y - 10} ${x + 80} ${y} S${x + 131} ${y + 10} ${x + 160} ${y}`;
  return d;
};

/** Moving water along the bottom edge of a panel. */
export default function WaveLine() {
  return (
    <Art viewBox="0 0 1120 120" slice className="h-[96px] md:h-[120px] w-full">
      {[20, 38, 56, 74, 92].map((y, i) => (
        <path key={y} className="drift" style={{ '--shift': '160px', '--t': `${18 - i * 2}s` } as React.CSSProperties} d={line(y)} strokeWidth="1" />
      ))}
    </Art>
  );
}
