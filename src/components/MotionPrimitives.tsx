import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useInView,
  useReducedMotion,
} from 'framer-motion';

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticWrapper: React.FC<MagneticProps> = ({
  children,
  className = '',
  strength = 0.28,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.3 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface WordRevealProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightColor?: string;
  delay?: number;
}

export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  className = '',
  highlightWords = [],
  highlightColor = 'var(--primary)',
  delay = 0,
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');

  if (shouldReduceMotion) {
    return (
      <span className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, '');
          const isHighlight = highlightWords.includes(clean);
          return (
            <span key={idx} style={isHighlight ? { color: highlightColor } : undefined}>
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <span ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '');
        const isHighlight = highlightWords.includes(clean);
        return (
          <span key={idx} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={isInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
              transition={{
                duration: 0.5,
                delay: delay + idx * 0.05,
                ease: SMOOTH_EASE,
              }}
              style={isHighlight ? { color: highlightColor } : undefined}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

interface MaskImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}

export const MaskImageReveal: React.FC<MaskImageRevealProps> = ({
  src,
  alt,
  className = '',
  style,
  delay = 0,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <img src={src} alt={alt} loading="lazy" className={className} style={style} />;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0% 12% 0% round 0.75rem)', opacity: 0.6 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0rem)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: SMOOTH_EASE }}
      className="overflow-hidden w-full"
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, delay, ease: SMOOTH_EASE }}
        className={className}
        style={style}
      />
    </motion.div>
  );
};

interface ParallaxShapeProps {
  children: React.ReactNode;
  offset?: number;
  rotateRange?: [number, number];
  className?: string;
}

export const ParallaxShape: React.FC<ParallaxShapeProps> = ({
  children,
  offset = 60,
  rotateRange = [-8, 12],
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true">
      <motion.div
        style={shouldReduceMotion ? undefined : { y, rotate }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
