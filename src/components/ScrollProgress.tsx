import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-1 z-[90] bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          backgroundColor: 'var(--primary)',
        }}
        className="h-full w-full will-change-transform"
      />
    </div>
  );
};
