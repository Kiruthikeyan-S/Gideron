import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

interface StackingPanelProps {
  id: string;
  ariaLabelledBy?: string;
  zIndex: number;
  backgroundColor: string;
  children: React.ReactNode;
  className?: string;
  isFirst?: boolean;
}

export const StackingPanel: React.FC<StackingPanelProps> = ({
  id,
  ariaLabelledBy,
  zIndex,
  backgroundColor,
  children,
  className = '',
  isFirst = false,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [stickyTop, setStickyTop] = useState<number>(64);
  const [trackMinHeight, setTrackMinHeight] = useState<string>('125svh');

  // Measure inner panel height vs viewport height:
  // - Gives every panel a smooth dwell runway so it stays pinned briefly before the next layer covers it.
  // - If a panel is taller than the viewport (e.g. Featured Projects or mobile), lets user scroll 100% of it before pinning.
  useEffect(() => {
    const updateMeasurements = () => {
      const panel = panelRef.current;
      if (!panel) return;
      const vh = window.innerHeight;
      const navHeight = 64;
      const panelHeight = panel.getBoundingClientRect().height;

      if (panelHeight > vh - navHeight) {
        setStickyTop(vh - panelHeight);
        setTrackMinHeight(`${Math.round(panelHeight + vh * 0.22)}px`);
      } else {
        setStickyTop(navHeight);
        setTrackMinHeight('125svh');
      }
    };

    updateMeasurements();
    const resizeObserver = new ResizeObserver(updateMeasurements);
    if (panelRef.current) {
      resizeObserver.observe(panelRef.current);
    }
    window.addEventListener('resize', updateMeasurements);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateMeasurements);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  // Spring-smoothed progress for silky, weighted layer transitions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  // Panel stays at full scale/opacity during its dwell, then smoothly recedes as the next panel covers it
  const scale = useTransform(smoothProgress, [0, 0.35, 1], [1, 1, 0.92]);
  const opacity = useTransform(smoothProgress, [0, 0.45, 1], [1, 1, 0.45]);
  const y = useTransform(smoothProgress, [0, 0.35, 1], [0, 0, -24]);

  return (
    <div
      ref={trackRef}
      id={id}
      style={{
        zIndex,
        minHeight: shouldReduceMotion ? undefined : trackMinHeight,
      }}
      className="relative w-full"
    >
      <section
        ref={panelRef}
        aria-labelledby={ariaLabelledBy}
        style={{
          top: shouldReduceMotion ? undefined : `${stickyTop}px`,
          backgroundColor,
          borderColor: 'var(--border)',
        }}
        className={`${
          shouldReduceMotion ? 'relative' : 'sticky'
        } min-h-[100svh] w-full flex flex-col justify-center ${
          isFirst
            ? ''
            : 'rounded-t-[2rem] md:rounded-t-[2.75rem] border-t-2 shadow-[0_-24px_60px_-15px_rgba(15,23,42,0.22)] dark:shadow-[0_-24px_60px_-15px_rgba(0,0,0,0.75)]'
        } ${className}`}
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { scale, opacity, y }}
          className="w-full max-w-7xl mx-auto px-6 py-16 md:py-24 origin-top will-change-transform"
        >
          {children}
        </motion.div>
      </section>
    </div>
  );
};
