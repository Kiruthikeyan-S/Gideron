import React, { useState, useEffect } from 'react';
import { Eye, X } from 'lucide-react';
import { UI_UX_PROJECTS } from '../data/portfolioData';
import type { UIDesign } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';

export const DesignPortfolio: React.FC = () => {
  const [selectedDesign, setSelectedDesign] = useState<UIDesign | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedDesign) {
        setSelectedDesign(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDesign]);

  return (
    <section
      id="ui-ux"
      aria-labelledby="ui-ux-heading"
      className="py-20 border-t-2 text-left"
      style={{ borderColor: 'var(--border)' }}
    >
      <Reveal>
        <span
          className="font-mono-code text-xs font-medium uppercase"
          style={{ color: 'var(--coral)' }}
        >
          06 / UI &amp; UX DESIGN
        </span>
        <h2 id="ui-ux-heading" className="font-display font-bold text-4xl mt-2 mb-10">
          Product Design Concepts
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {UI_UX_PROJECTS.map((design, idx) => (
          <RevealCard key={design.id} delay={(idx % 3) * 0.07} className="h-full">
            <article
              className="card-3d rounded-2xl overflow-hidden flex flex-col justify-between h-full"
            >
            <div>
              <img
                src={design.image}
                alt={design.title}
                loading="lazy"
                className="w-full h-48 object-cover border-b-2"
                style={{ borderColor: 'var(--border)' }}
              />
              <div className="p-6 flex flex-col gap-2">
                <span
                  className="font-mono-code text-xs font-bold uppercase"
                  style={{ color: idx % 2 === 0 ? 'var(--primary)' : 'var(--coral)' }}
                >
                  {design.category}
                </span>
                <h3 className="font-display font-bold text-xl">{design.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {design.description}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t-2" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={() => setSelectedDesign(design)}
                className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold hover:underline cursor-pointer"
                style={{ color: 'var(--primary)' }}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Preview Design Concept</span>
              </button>
            </div>
            </article>
          </RevealCard>
        ))}
      </div>

      {selectedDesign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="design-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setSelectedDesign(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card-3d relative w-full max-w-2xl rounded-2xl p-6 sm:p-8 text-left"
          >
            <button
              type="button"
              onClick={() => setSelectedDesign(null)}
              aria-label="Close preview"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl border-2 flex items-center justify-center cursor-pointer"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
            >
              <X className="w-4 h-4" />
            </button>

            <span
              className="font-mono-code text-xs font-bold uppercase"
              style={{ color: 'var(--coral)' }}
            >
              {selectedDesign.category} · STATIC CONCEPT PREVIEW
            </span>
            <h3 id="design-modal-title" className="font-display font-bold text-2xl mt-1 mb-2 pr-10">
              {selectedDesign.title}
            </h3>
            <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>
              {selectedDesign.description}
            </p>
            <img
              src={selectedDesign.image}
              alt={selectedDesign.title}
              className="w-full h-72 object-cover rounded-xl border-2 mb-5"
              style={{ borderColor: 'var(--border)' }}
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedDesign(null)}
                className="px-5 py-2 rounded-xl font-semibold text-xs border-2 cursor-pointer"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
