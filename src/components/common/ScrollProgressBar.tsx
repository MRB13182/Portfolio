import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

export const ScrollProgressBar: React.FC = () => {
  const { isNeon } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [hasScrolled, setHasScrolled] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 350,
    damping: 38,
    restDelta: 0.0005,
  });
  const progressBg = isNeon ? '#B7F32B' : 'linear-gradient(90deg, #3B82F6 0%, #69AFFF 50%, #9B7DFF 100%)';

  useEffect(() => {
    const unsubscribe = scrollY.on('change', latest => setHasScrolled(latest > 2));
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <div id="scroll-progress-bar" aria-hidden="true" className="fixed top-0 left-0 right-0 z-[60] pointer-events-none select-none">
      <div className={`relative h-[2px] w-full transition-opacity duration-300 ${hasScrolled ? 'opacity-100' : 'opacity-0'} ${isNeon ? 'bg-black/[0.025]' : 'bg-[#172B4D]/[0.06]'}`}>
        <motion.div
          style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX, transformOrigin: '0% 50%', background: progressBg }}
          className="h-full w-full"
        />
      </div>
    </div>
  );
};
