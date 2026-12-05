import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';
import { StackingPanel } from './StackingPanel';

export const Skills: React.FC = () => {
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

  return (
    <StackingPanel
      id="skills"
      ariaLabelledBy="skills-heading"
      zIndex={30}
      backgroundColor="var(--surface-alt)"
      className="text-left"
    >
      <Reveal>
        <span
          className="font-mono-code text-xs font-medium uppercase"
          style={{ color: 'var(--primary)' }}
        >
          03 / TECHNICAL SKILLS
        </span>
        <h2 id="skills-heading" className="font-display font-bold text-4xl mt-2 mb-10">
          Core Stack &amp; Tooling
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {SKILL_CATEGORIES.map((category, idx) => (
          <RevealCard key={category.title} delay={idx * 0.07} className="h-full">
            <div className="card-3d rounded-2xl p-6 flex flex-col gap-3 h-full">
              <span
                className="font-mono-code text-xs font-bold"
                style={{ color: getAccentColor(category.accent) }}
              >
                {category.shortLabel}
              </span>
              <p className="font-semibold text-base leading-relaxed">
                {category.skills.map((s) => s.name).join(' · ')}
              </p>
            </div>
          </RevealCard>
        ))}
      </div>
    </StackingPanel>
  );
};
