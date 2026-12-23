type Vars = React.CSSProperties & Record<'--w' | '--delay', string | number>;

/**
 * Headline built like the logo: heavy lines set to the full width with a
 * plate stamped across the seam. `w` is the line's width in em, measured in Abril Fatface.
 */
export default function Lockup({ as: Tag = 'h2', top, plate, bottom, className = '' }: {
  as?: 'h1' | 'h2';
  top: { text: string; w: number };
  plate: string;
  bottom: { text: string; w: number };
  className?: string;
}) {
  return (
    <Tag className={`lockup ${className}`}>
      <span className="lockup-line blur-load" style={{ '--w': top.w, '--delay': '0s' } as Vars}>{top.text}</span>{' '}
      <span className="lockup-plate"><span className="plate stamp" style={{ '--delay': '0.7s' } as React.CSSProperties}>{plate}</span></span>{' '}
      <span className="lockup-line blur-load" style={{ '--w': bottom.w, '--delay': '0.18s' } as Vars}>{bottom.text}</span>
    </Tag>
  );
}
