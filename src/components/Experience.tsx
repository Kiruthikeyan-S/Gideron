import React from 'react';
import { EXPERIENCES, PERSONAL_INFO, CERTIFICATIONS, ACTIVITIES } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';
import { StackingPanel } from './StackingPanel';

export const Experience: React.FC = () => {
  const accents = ['var(--primary)', 'var(--secondary)', 'var(--coral)'];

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
          Journey
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 mb-10">
        {EXPERIENCES.map((exp, idx) => (
          <RevealCard key={`${exp.role}-${exp.company}`} delay={idx * 0.08} className="h-full">
            <article className="card-3d rounded-2xl p-6 flex flex-col justify-between gap-4 h-full">
              <div className="flex flex-col gap-2">
                <span
                  className="font-mono-code text-xs font-bold uppercase"
                  style={{ color: accents[idx % accents.length] }}
                >
                  {exp.duration}
                </span>
                <h3 className="font-display font-bold text-xl">{exp.role}</h3>
                <p className="text-sm font-semibold" style={{ color: 'var(--primary)' }}>
                  {exp.company}
                </p>
                <ul className="space-y-1.5 text-sm pt-1" style={{ color: 'var(--text-muted)' }}>
                  {exp.description.slice(0, 3).map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t-2" style={{ borderColor: 'var(--border)' }}>
                {exp.skills.slice(0, 4).map((sk) => (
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
          </RevealCard>
        ))}

        {/* Formal Education Card */}
        <RevealCard delay={EXPERIENCES.length * 0.08} className="h-full">
          <article className="card-3d rounded-2xl p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-2">
              <span
                className="font-mono-code text-xs font-bold uppercase"
                style={{ color: 'var(--coral)' }}
              >
                {PERSONAL_INFO.education.period}
              </span>
              <h3 className="font-display font-bold text-xl">{PERSONAL_INFO.education.degree}</h3>
              <p className="text-sm font-semibold" style={{ color: 'var(--primary)' }}>
                {PERSONAL_INFO.education.college}
              </p>
              <p className="text-sm pt-1" style={{ color: 'var(--text-muted)' }}>
                Focused on Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, Data Analytics, and Full-Stack Software Engineering.
              </p>
            </div>
            <div className="pt-3 border-t-2" style={{ borderColor: 'var(--border)' }}>
              <span
                className="px-2.5 py-1 rounded-md border text-[11px] font-mono-code font-semibold"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
              >
                Status: {PERSONAL_INFO.education.status}
              </span>
            </div>
          </article>
        </RevealCard>
      </div>

      {/* Hackathons & Certifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        <RevealCard delay={0.12}>
          <div className="card-3d rounded-2xl p-6 h-full">
            <span
              className="font-mono-code text-xs font-bold uppercase"
              style={{ color: 'var(--coral)' }}
            >
              HACKATHONS &amp; EXPOS
            </span>
            <div className="mt-4 space-y-4">
              {ACTIVITIES.map((act) => (
                <div key={act.title} className="pb-3 border-b last:border-b-0 last:pb-0" style={{ borderColor: 'var(--border)' }}>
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

        <RevealCard delay={0.18}>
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
