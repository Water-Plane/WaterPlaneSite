'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <span className="relative inline-block mr-[0.28em]">
      <motion.span style={{ opacity }}>{word}</motion.span>
    </span>
  );
}

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
export default function ScrollWords({ text, className = '', style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className} style={style}>
      {words.map((w, i) => {
        const start = i / words.length;
        return <Word key={i} word={w} range={[start, Math.min(1, start + 1.5 / words.length)]} progress={scrollYProgress} />;
      })}
    </p>
  );
}
