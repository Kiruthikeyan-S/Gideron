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
  decorativeBackdrop?: React.ReactNode;
  dwellRatioDesktop?: number;
}

export const StackingPanel: React.FC<StackingPanelProps> = ({
  id,
  ariaLabelledBy,
  zIndex,
  backgroundColor,
  children,
  className = '',
  isFirst = false,
  decorativeBackdrop,
  dwellRatioDesktop = 0.24,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [stickyTop, setStickyTop] = useState<number>(64);
  const [trackMinHeight, setTrackMinHeight] = useState<string>('126svh');
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const updateMeasurements = () => {
      const panel = panelRef.current;
      if (!panel) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      setIsMobile(mobile);

      const navHeight = 64;
      const panelHeight = panel.getBoundingClientRect().height;
      const dwellRatio = mobile ? 0.14 : dwellRatioDesktop;

      if (panelHeight > vh - navHeight) {
        setStickyTop(vh - panelHeight);
        setTrackMinHeight(`${Math.round(panelHeight + vh * dwellRatio)}px`);
      } else {
        setStickyTop(navHeight);
        setTrackMinHeight(mobile ? '114svh' : `${Math.round(100 + dwellRatio * 100)}svh`);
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
  }, [dwellRatioDesktop]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });

  // Layered depth: when the next panel rises over this panel, it recedes in scale, opacity, and Y
  const scale = useTransform(smoothProgress, [0, 0.35, 1], [1, 1, isMobile ? 0.96 : 0.92]);
  const opacity = useTransform(smoothProgress, [0, 0.45, 1], [1, 1, isMobile ? 0.65 : 0.45]);
  const y = useTransform(smoothProgress, [0, 0.35, 1], [0, 0, isMobile ? -12 : -28]);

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
        } min-h-[100svh] w-full flex flex-col justify-center overflow-hidden ${
          isFirst
            ? ''
            : 'rounded-t-[2rem] md:rounded-t-[3rem] border-t-2 shadow-[0_-24px_60px_-15px_rgba(15,23,42,0.20)] dark:shadow-[0_-24px_60px_-15px_rgba(0,0,0,0.75)]'
        } ${className}`}
      >
        {/* Optional Per-Scene Parallax / Curved Backdrop */}
        {decorativeBackdrop}

        <motion.div
          style={shouldReduceMotion ? undefined : { scale, opacity, y }}
          className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16 md:py-24 origin-top will-change-transform"
        >
          {children}
        </motion.div>
      </section>
    </div>
  );
};
