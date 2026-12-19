'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin cream progress bar pinned to the top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-[#f0ede6]"
      style={{ scaleX }}
    />
  );
}
