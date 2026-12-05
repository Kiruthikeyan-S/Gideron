import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { StackingPanel } from './StackingPanel';
import { WordReveal, ParallaxShape } from './MotionPrimitives';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Skills: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const getAccentColor = (accent: 'primary' | 'secondary' | 'coral') => {
    switch (accent) {
      case 'secondary':
        return 'var(--secondary)';
      case 'coral':
        return 'var(--coral)';
      default:
        return 'var(--primary)';
    }
  };

  // Directional + 3D rotational entrance per bento cell
  const getBentoMotion = (idx: number) => {
    if (shouldReduceMotion) return { initial: undefined, animate: undefined };
    const variants = [
      { initial: { opacity: 0, x: -32, rotateY: -10 }, animate: { opacity: 1, x: 0, rotateY: 0 } },
      { initial: { opacity: 0, y: 32, rotateX: 10 }, animate: { opacity: 1, y: 0, rotateX: 0 } },
      { initial: { opacity: 0, x: 32, rotateY: 10 }, animate: { opacity: 1, x: 0, rotateY: 0 } },
      { initial: { opacity: 0, x: -24, y: 24, rotate: -2 }, animate: { opacity: 1, x: 0, y: 0, rotate: 0 } },
      { initial: { opacity: 0, y: 36, scale: 0.94 }, animate: { opacity: 1, y: 0, scale: 1 } },
      { initial: { opacity: 0, x: 24, y: 24, rotate: 2 }, animate: { opacity: 1, x: 0, y: 0, rotate: 0 } },
    ];
    return variants[idx % variants.length];
  };

  const skillsBackdrop = (
    <ParallaxShape
      offset={45}
      rotateRange={[-5, 8]}
      className="absolute -bottom-16 -left-16 w-96 h-96 opacity-15 hidden md:block"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
        <path
          d="M20,100 Q60,20 100,100 T180,100"
          stroke="var(--primary)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M20,130 Q60,50 100,130 T180,130"
          stroke="var(--coral)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
      </svg>
    </ParallaxShape>
  );

  return (
    <StackingPanel
      id="skills"
      ariaLabelledBy="skills-heading"
      zIndex={30}
      backgroundColor="var(--surface-alt)"
      className="text-left"
      decorativeBackdrop={skillsBackdrop}
    >
      <Reveal>
        <span
          className="font-mono-code text-xs font-medium uppercase"
          style={{ color: 'var(--primary)' }}
        >
          03 / TECHNICAL SKILLS
        </span>
        <h2 id="skills-heading" className="font-display font-bold text-4xl mt-2 mb-10">
          <WordReveal text="Core Stack & Tooling" highlightWords={['Stack']} />
        </h2>
      </Reveal>

      {/* Bento Grid with 3D Directional Entrances */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 perspective-stage">
        {SKILL_CATEGORIES.map((category, idx) => {
          // Bento spans: Frontend (3 cols), Backend (3 cols), AI & ML (4 cols), Database (2 cols), Tools (3 cols), Other (3 cols)
          const colSpan =
            idx === 2
              ? 'md:col-span-4'
              : idx === 3
                ? 'md:col-span-2'
                : 'md:col-span-3';
          const motionPreset = getBentoMotion(idx);

          return (
            <motion.div
              key={category.title}
              initial={motionPreset.initial}
              whileInView={motionPreset.animate}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE }}
              className={`${colSpan} will-change-transform`}
            >
              <div className="card-3d rounded-2xl p-6 flex flex-col justify-between gap-4 h-full">
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-code text-xs font-bold"
                    style={{ color: getAccentColor(category.accent) }}
                  >
                    {category.shortLabel}
                  </span>
                  <span
                    className="font-mono-code text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {category.skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((s) => (
                    <span
                      key={s.name}
                      className="px-3 py-1 rounded-lg border text-xs font-semibold"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </StackingPanel>
  );
};
