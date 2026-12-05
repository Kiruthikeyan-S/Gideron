import React from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { StackingPanel } from './StackingPanel';
import { MagneticWrapper, WordReveal, ParallaxShape } from './MotionPrimitives';

const HERO_PILLARS = ['Web Development', 'Mobile Apps', 'AI & Computer Vision'];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STUCK_GRID_ITEMS: {
  label: string;
  start: number;
  end: number;
  color: string;
  sizeClass: string;
  isCenter?: boolean;
  desktopOnly?: boolean;
}[] = [
  { label: 'React', start: 2, end: 13, color: 'var(--primary)', sizeClass: 'text-xl md:text-3xl' },
  { label: 'TypeScript', start: 3, end: 14, color: 'var(--secondary)', sizeClass: 'text-lg md:text-2xl' },
  { label: 'Python', start: 4, end: 15, color: 'var(--coral)', sizeClass: 'text-xl md:text-3xl' },
  { label: 'FastAPI', start: 5, end: 16, color: 'var(--primary)', sizeClass: 'text-lg md:text-2xl', desktopOnly: true },
  { label: 'Data Analytics', start: 6, end: 17, color: 'var(--secondary)', sizeClass: 'text-lg md:text-2xl' },
  {
    label: 'Full Stack Development',
    start: 4,
    end: 19,
    color: 'var(--text)',
    sizeClass: '',
    isCenter: true,
  },
  { label: 'Software Testing', start: 7, end: 18, color: 'var(--coral)', sizeClass: 'text-lg md:text-2xl' },
  { label: 'AI Engineering', start: 5, end: 17, color: 'var(--primary)', sizeClass: 'text-xl md:text-3xl' },
  { label: 'Computer Vision', start: 8, end: 19, color: 'var(--secondary)', sizeClass: 'text-lg md:text-2xl' },
  { label: 'UI/UX', start: 9, end: 20, color: 'var(--coral)', sizeClass: 'text-2xl md:text-4xl' },
  { label: 'YOLOv11', start: 10, end: 20, color: 'var(--primary)', sizeClass: 'text-lg md:text-2xl', desktopOnly: true },
  { label: 'MongoDB', start: 11, end: 21, color: 'var(--secondary)', sizeClass: 'text-lg md:text-2xl', desktopOnly: true },
  { label: 'React Native', start: 12, end: 22, color: 'var(--coral)', sizeClass: 'text-lg md:text-2xl', desktopOnly: true },
];

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 20 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const heroBackdrop = (
    <>
      {/* 4x4 CSS Scroll-Driven 3D Typography Field (.stuck-grid) */}
      <div className="stuck-grid" aria-hidden="true">
        {STUCK_GRID_ITEMS.map((item) => (
          <span
            key={item.label}
            className={`stuck-grid-item ${item.sizeClass} ${
              item.isCenter ? 'stuck-grid-item--center' : ''
            } ${item.desktopOnly ? 'stuck-grid-item--desktop-only' : ''}`}
            style={
              {
                '--range-start': item.start,
                '--range-end': item.end,
                '--item-color': item.color,
              } as React.CSSProperties
            }
          >
            {item.label}
          </span>
        ))}
      </div>

      {/* Organic Curved SVG Shape with Scroll Parallax */}
      <ParallaxShape
        offset={55}
        rotateRange={[-6, 10]}
        className="absolute -top-16 -right-16 w-80 h-80 opacity-20 hidden md:block"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
          <path
            d="M45.7,-63.2C59.3,-54.8,70.4,-41.4,75.8,-26.1C81.2,-10.8,80.9,6.4,74.8,21.4C68.7,36.4,56.8,49.2,42.8,58.6C28.8,68,12.7,74,-3.8,78.4C-20.3,82.8,-37.2,85.6,-51.1,78.5C-65,71.4,-75.9,54.4,-80.2,36.4C-84.5,18.4,-82.2,-0.6,-75.5,-17.5C-68.8,-34.4,-57.7,-49.2,-43.9,-57.7C-30.1,-66.2,-13.6,-68.4,1.9,-70.7C17.4,-73,32.1,-71.6,45.7,-63.2Z"
            transform="translate(100 100)"
            stroke="var(--primary)"
            strokeWidth="3"
          />
        </svg>
      </ParallaxShape>

      <ParallaxShape
        offset={-40}
        rotateRange={[8, -10]}
        className="absolute bottom-8 left-6 w-44 h-44 opacity-15 hidden md:block"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
          <circle cx="60" cy="60" r="46" stroke="var(--coral)" strokeWidth="2.5" strokeDasharray="8 8" />
        </svg>
      </ParallaxShape>
    </>
  );

  return (
    <StackingPanel
      id="home"
      ariaLabelledBy="hero-heading"
      zIndex={10}
      backgroundColor="var(--bg)"
      isFirst
      dwellRatioDesktop={0.85}
      decorativeBackdrop={heroBackdrop}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Kinetic Typography & Magnetic CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-xl border-2 font-mono-code text-xs font-medium"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Available for opportunities</span>
          </motion.div>

          <h1
            id="hero-heading"
            className="font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.06]"
          >
            <WordReveal
              text="Turning Ideas Into Digital Experiences."
              highlightWords={['Digital', 'Experiences']}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
            className="font-mono-code text-sm font-semibold tracking-wider"
            style={{ color: 'var(--primary)' }}
          >
            {PERSONAL_INFO.name}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
            className="text-base sm:text-lg max-w-xl leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            I design, develop and build websites, mobile applications and intelligent software solutions.
          </motion.p>

          {/* Capability Chips */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38, ease: EASE }}
            className="flex flex-wrap gap-2.5"
          >
            {HERO_PILLARS.map((pillar) => (
              <span
                key={pillar}
                className="px-3.5 py-1.5 rounded-xl border-2 font-mono-code text-xs font-semibold"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                {pillar}
              </span>
            ))}
          </motion.div>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.44, ease: EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticWrapper>
              <a
                href="#projects"
                className="inline-block px-6 py-3.5 rounded-xl font-semibold text-sm text-white transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                Explore Projects ↗
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href="#contact"
                className="inline-block px-6 py-3.5 rounded-xl font-semibold text-sm border-2 transition-transform hover:-translate-y-0.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                Get in Touch
              </a>
            </MagneticWrapper>

            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-code text-xs font-medium hover:underline"
              style={{ color: 'var(--primary)' }}
            >
              GitHub ↗
            </a>
            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-code text-xs font-medium hover:underline"
              style={{ color: 'var(--secondary)' }}
            >
              LinkedIn ↗
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive Cursor-Responsive 3D Perspective Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="lg:col-span-5 perspective-stage relative flex flex-col items-center gap-6"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="card-3d rounded-3xl overflow-hidden w-full max-w-md will-change-transform"
          >
            <img
              src="/profile.jpg"
              alt={`${PERSONAL_INFO.name} — Portrait`}
              className="w-full h-80 sm:h-96 object-cover object-center"
            />
            <div
              className="p-5 flex items-center justify-between gap-4 border-t-2"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="/about-portrait.jpg"
                  alt={PERSONAL_INFO.name}
                  className="w-11 h-11 rounded-xl object-cover object-center border-2"
                  style={{ borderColor: 'var(--primary)' }}
                />
                <div>
                  <p className="font-display font-bold text-sm">{PERSONAL_INFO.name}</p>
                  <p className="font-mono-code text-xs" style={{ color: 'var(--text-muted)' }}>
                    Web · Mobile Apps · AI
                  </p>
                </div>
              </div>
              <span
                className="float-geo inline-flex items-center justify-center w-10 h-10 rounded-xl text-white shrink-0"
                style={{ backgroundColor: 'var(--coral)' }}
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-lg">deployed_code</span>
              </span>
            </div>
          </motion.div>

          {/* Highlight Metric Tiles */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-md">
            {[
              { top: '13+', sub: 'Featured projects', color: 'var(--primary)' },
              { top: 'Web', sub: 'Development', color: 'var(--secondary)' },
              { top: 'Apps', sub: 'Mobile products', color: 'var(--coral)' },
            ].map((tile, idx) => (
              <motion.div
                key={tile.top}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.4 + idx * 0.08, ease: EASE }}
                className="card-3d rounded-2xl p-3.5 text-left"
              >
                <p
                  className={`font-display font-bold ${idx === 0 ? 'text-2xl' : 'text-base'}`}
                  style={{ color: tile.color }}
                >
                  {tile.top}
                </p>
                <p className="font-mono-code text-[11px] leading-tight mt-1" style={{ color: 'var(--text-muted)' }}>
                  {tile.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </StackingPanel>
  );
};
