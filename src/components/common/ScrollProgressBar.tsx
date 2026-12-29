import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[99] origin-left bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
};
