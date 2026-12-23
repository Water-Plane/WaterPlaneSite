'use client';

import { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';

// Scroll-linked styles are cancelled in globals.css (.scroll-fx) for reduced motion.

/** Content that softens and recedes as it scrolls away. */
export function FadeAway({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0.25, 0.95], [1, 0]);
  const scale = useTransform(scrollYProgress, [0.25, 1], [1, 0.94]);
  const filter = useTransform(scrollYProgress, [0.25, 0.95], ['blur(0px)', 'blur(14px)']);
  return (
    <div ref={ref} className={className}>
      <motion.div className="scroll-fx" style={{ opacity, scale, filter }}>{children}</motion.div>
    </div>
  );
}

/** Frame that grows to full size and comes into focus as it scrolls up. */
export function FocusIn({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const filter = useTransform(scrollYProgress, [0, 0.7], ['blur(10px)', 'blur(0px)']);
  return (
    <div ref={ref} className={className}>
      <motion.div className="scroll-fx" style={{ scale, filter }}>{children}</motion.div>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const filter = useTransform(progress, range, ['blur(5px)', 'blur(0px)']);
  return <motion.span className="scroll-fx inline-block" style={{ opacity, filter }}>{children}</motion.span>;
}

/** Statement that comes into focus word by word with the scroll. */
export function FocusText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
            <span key={i}>
              <Word progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>{w}</Word>{' '}
            </span>
          ))}
    </p>
  );
}
