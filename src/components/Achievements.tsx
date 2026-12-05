import React from 'react';
import { ACHIEVEMENTS, ACTIVITIES } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';

export const Achievements: React.FC = () => {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-20 border-t-2 text-left"
      style={{ borderColor: 'var(--border)' }}
    >
      <Reveal>
        <span
          className="font-mono-code text-xs font-medium uppercase"
          style={{ color: 'var(--coral)' }}
        >
          09 / MILESTONES
        </span>
        <h2 id="achievements-heading" className="font-display font-bold text-4xl mt-2 mb-10">
          Hackathons &amp; Highlights
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-10">
        {ACTIVITIES.map((act, idx) => (
          <RevealCard key={act.title} delay={idx * 0.08} className="h-full">
            <article className="card-3d rounded-2xl p-6 flex flex-col gap-2 h-full">
            <span
              className="font-mono-code text-xs font-bold uppercase"
              style={{ color: idx === 0 ? 'var(--primary)' : 'var(--coral)' }}
            >
              {act.type} · {act.organization}
            </span>
            <h3 className="font-display font-bold text-xl">{act.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {act.description}
            </p>
            </article>
          </RevealCard>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {ACHIEVEMENTS.map((item, idx) => (
          <RevealCard key={item.label} delay={idx * 0.06}>
            <div className="card-3d rounded-2xl p-5 text-center">
              <div
                className="font-display font-bold text-3xl"
                style={{ color: 'var(--primary)' }}
              >
                {item.value}
                {item.suffix}
              </div>
              <p className="font-mono-code text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                {item.label}
              </p>
            </div>
          </RevealCard>
        ))}
      </div>
    </section>
  );
};
