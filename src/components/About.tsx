import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';
import { StackingPanel } from './StackingPanel';
import { WordReveal, ParallaxShape } from './MotionPrimitives';

const WHAT_I_DO = [
  'Mobile & Android app development (Google Play)',
  'Website development & responsive design',
  'Frontend and backend development',
  'Web application development',
  'AI, Machine Learning & Computer Vision projects',
];

export const About: React.FC = () => {
  const bioParagraphs = PERSONAL_INFO.aboutBio.split('\n\n');
  const svgRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: svgRef,
    offset: ['start end', 'end start'],
  });
  const pathLength = useTransform(scrollYProgress, [0.1, 0.7], [0, 1]);

  const aboutBackdrop = (
    <div ref={svgRef} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1200 500"
        className="w-full h-full opacity-15"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M-50,420 C250,120 480,460 760,210 C960,30 1120,260 1260,120"
          stroke="var(--primary)"
          strokeWidth="4"
          strokeLinecap="round"
          style={shouldReduceMotion ? undefined : { pathLength }}
        />
      </svg>

      <ParallaxShape
        offset={35}
        rotateRange={[-12, 12]}
        className="absolute top-12 right-12 w-24 h-24 opacity-20 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <rect x="18" y="18" width="64" height="64" rx="16" stroke="var(--secondary)" strokeWidth="3" />
        </svg>
      </ParallaxShape>
    </div>
  );

  return (
    <StackingPanel
      id="about"
      ariaLabelledBy="about-heading"
      zIndex={40}
      backgroundColor="var(--surface)"
      className="text-left"
      decorativeBackdrop={aboutBackdrop}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <Reveal>
            <span
              className="font-mono-code text-xs font-medium uppercase"
              style={{ color: 'var(--primary)' }}
            >
              04 / ABOUT
            </span>
            <h2 id="about-heading" className="font-display font-bold text-4xl mt-2">
              <WordReveal text="About Me." highlightWords={['Me']} />
            </h2>
          </Reveal>

          <RevealCard delay={0.1}>
            <div className="card-3d rounded-2xl p-6 flex flex-col gap-2">
              <span
                className="font-mono-code text-xs font-bold uppercase"
                style={{ color: 'var(--secondary)' }}
              >
                EDUCATION · {PERSONAL_INFO.education.period}
              </span>
              <h3 className="font-display font-bold text-lg">{PERSONAL_INFO.education.degree}</h3>
              <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {PERSONAL_INFO.education.college} · {PERSONAL_INFO.education.status}
              </p>
              <p className="font-mono-code text-xs pt-1" style={{ color: 'var(--primary)' }}>
                {PERSONAL_INFO.contact.location}
              </p>
            </div>
          </RevealCard>
        </div>

        {/* Right Column */}
        <RevealCard delay={0.16} className="lg:col-span-7">
          <div className="card-3d rounded-2xl p-8 flex flex-col gap-6">
            <div className="space-y-4 text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-5 border-t-2" style={{ borderColor: 'var(--border)' }}>
              <span
                className="font-mono-code text-xs font-bold uppercase block mb-3"
                style={{ color: 'var(--coral)' }}
              >
                WHAT I DO
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-medium">
                {WHAT_I_DO.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--primary)' }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="pt-5 border-t-2 flex flex-wrap items-center justify-between gap-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                Feel free to connect with me or contact me for freelance projects and professional opportunities.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  Contact Me
                </a>
                <a
                  href={PERSONAL_INFO.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-code text-xs font-semibold hover:underline"
                  style={{ color: 'var(--primary)' }}
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </RevealCard>
      </div>
    </StackingPanel>
  );
};
