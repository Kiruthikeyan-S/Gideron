import React from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { StackingPanel } from './StackingPanel';

const HERO_PILLARS = ['Web Development', 'Mobile Apps', 'AI & Computer Vision'];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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

  return (
    <StackingPanel
      id="home"
      ariaLabelledBy="hero-heading"
      zIndex={10}
      backgroundColor="var(--bg)"
      isFirst
      className="relative"
    >
      {/* Subtle Architectural Dot Grid */}
      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        {/* Left Column: Staggered Layer Entrance */}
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

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.05]"
          >
            Turning Ideas Into{' '}
            <span style={{ color: 'var(--primary)' }}>Digital Experiences.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="font-mono-code text-sm font-semibold tracking-wider"
            style={{ color: 'var(--primary)' }}
          >
            {PERSONAL_INFO.name}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            className="text-base sm:text-lg max-w-xl leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            I design, develop and build websites, mobile applications and intelligent software solutions.
          </motion.p>

          {/* Capability Chips */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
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

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl font-semibold text-sm text-white transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              Explore Projects ↗
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 rounded-xl font-semibold text-sm border-2 transition-transform hover:-translate-y-0.5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              Get in Touch
            </a>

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
                transition={{ duration: 0.45, delay: 0.38 + idx * 0.08, ease: EASE }}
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
