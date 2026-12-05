import React from 'react';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-20 border-t-2 text-left"
      style={{ borderColor: 'var(--border)' }}
    >
      <Reveal>
        <span
          className="font-mono-code text-xs font-medium uppercase"
          style={{ color: 'var(--secondary)' }}
        >
          08 / CREDENTIALS
        </span>
        <h2 id="certifications-heading" className="font-display font-bold text-4xl mt-2 mb-10">
          Certifications
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {CERTIFICATIONS.map((cert, idx) => (
          <RevealCard key={cert.title} delay={(idx % 3) * 0.07} className="h-full">
            <article className="card-3d rounded-2xl p-6 flex items-start gap-4 h-full">
            <div
              className="w-10 h-10 rounded-xl border-2 flex items-center justify-center shrink-0"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
            >
              <Award className="w-5 h-5" style={{ color: 'var(--primary)' }} aria-hidden="true" />
            </div>
            <div>
              <span
                className="font-mono-code text-xs font-bold uppercase"
                style={{ color: 'var(--primary)' }}
              >
                {cert.date}
              </span>
              <h3 className="font-display font-bold text-base mt-0.5">{cert.title}</h3>
              <p className="text-xs font-medium mt-1" style={{ color: 'var(--text-muted)' }}>
                {cert.issuer}
              </p>
            </div>
            </article>
          </RevealCard>
        ))}
      </div>
    </section>
  );
};
