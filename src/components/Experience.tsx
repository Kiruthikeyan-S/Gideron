import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { EXPERIENCES, PERSONAL_INFO, CERTIFICATIONS, ACTIVITIES } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';
import { StackingPanel } from './StackingPanel';
import { WordReveal } from './MotionPrimitives';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const accents = ['var(--primary)', 'var(--secondary)', 'var(--coral)'];

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
  });

  const milestones = [
    ...EXPERIENCES.map((exp) => ({
      duration: exp.duration,
      title: exp.role,
      org: exp.company,
      bullets: exp.description.slice(0, 3),
      skills: exp.skills.slice(0, 4),
    })),
    {
      duration: PERSONAL_INFO.education.period,
      title: PERSONAL_INFO.education.degree,
      org: PERSONAL_INFO.education.college,
      bullets: [
        'Focused on Artificial Intelligence, Machine Learning, Deep Learning, and Computer Vision.',
        `Status: ${PERSONAL_INFO.education.status}`,
      ],
      skills: ['AI & DS', 'Python', 'Deep Learning', 'Full Stack'],
    },
  ];

  return (
    <StackingPanel
      id="experience"
      ariaLabelledBy="experience-heading"
      zIndex={50}
      backgroundColor="var(--bg)"
      className="text-left"
    >
      <Reveal>
        <span
          className="font-mono-code text-xs font-medium uppercase"
          style={{ color: 'var(--primary)' }}
        >
          05 / EXPERIENCE &amp; CREDENTIALS
        </span>
        <h2 id="experience-heading" className="font-display font-bold text-4xl mt-2 mb-10">
          <WordReveal text="Visual Storytelling Timeline" highlightWords={['Timeline']} />
        </h2>
      </Reveal>

      {/* Progressive Scroll-Driven Vertical Timeline */}
      <div ref={timelineRef} className="relative max-w-5xl mx-auto mb-12">
        {/* Background Track Line */}
        <div
          className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 md:-translate-x-1/2 opacity-25"
          style={{ backgroundColor: 'var(--border)' }}
          aria-hidden="true"
        />

        {/* Scroll-Drawn Active Spine */}
        <motion.div
          style={
            shouldReduceMotion
              ? { backgroundColor: 'var(--primary)' }
              : { scaleY: lineScaleY, transformOrigin: '50% 0%', backgroundColor: 'var(--primary)' }
          }
          className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 md:-translate-x-1/2 will-change-transform"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {milestones.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const accent = accents[idx % accents.length];

            return (
              <motion.div
                key={`${item.title}-${item.org}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, x: isLeft ? -28 : 28, y: 16 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
                className={`relative pl-12 md:pl-0 flex flex-col md:flex-row ${
                  isLeft ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-4 md:left-1/2 top-6 w-4 h-4 rounded-full border-4 -translate-x-1/2 z-10"
                  style={{ backgroundColor: accent, borderColor: 'var(--bg)' }}
                  aria-hidden="true"
                />

                <article className="card-3d rounded-2xl p-6 md:w-[46%] flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-mono-code text-xs font-bold uppercase" style={{ color: accent }}>
                      {item.duration}
                    </span>
                    <h3 className="font-display font-bold text-xl">{item.title}</h3>
                    <p className="text-sm font-semibold" style={{ color: 'var(--primary)' }}>
                      {item.org}
                    </p>
                    <ul className="space-y-1.5 text-sm pt-1" style={{ color: 'var(--text-muted)' }}>
                      {item.bullets.map((b, i) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t-2" style={{ borderColor: 'var(--border)' }}>
                    {item.skills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded-md border text-[11px] font-mono-code"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Hackathons & Certifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        <RevealCard delay={0.1}>
          <div className="card-3d rounded-2xl p-6 h-full">
            <span
              className="font-mono-code text-xs font-bold uppercase"
              style={{ color: 'var(--coral)' }}
            >
              HACKATHONS &amp; EXPOS
            </span>
            <div className="mt-4 space-y-4">
              {ACTIVITIES.map((act) => (
                <div
                  key={act.title}
                  className="pb-3 border-b last:border-b-0 last:pb-0"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <p className="font-display font-bold text-base">{act.title}</p>
                  <p className="text-xs font-mono-code" style={{ color: 'var(--primary)' }}>
                    {act.organization}
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {act.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealCard>

        <RevealCard delay={0.16}>
          <div className="card-3d rounded-2xl p-6 h-full">
            <span
              className="font-mono-code text-xs font-bold uppercase"
              style={{ color: 'var(--secondary)' }}
            >
              CERTIFICATIONS
            </span>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="flex items-start justify-between gap-3">
                  <span className="font-medium">{cert.title}</span>
                  <span
                    className="font-mono-code text-[11px] shrink-0 px-2 py-0.5 rounded border"
                    style={{ borderColor: 'var(--border)', color: 'var(--primary)' }}
                  >
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </RevealCard>
      </div>
    </StackingPanel>
  );
};
