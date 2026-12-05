import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { X, Github, ExternalLink, BookOpen } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';
import { StackingPanel } from './StackingPanel';
import { MaskImageReveal, WordReveal } from './MotionPrimitives';

const CATEGORIES = ['All', 'Mobile App', 'Full-Stack Web', 'Computer Vision', 'AI / ML', 'Data Analytics'];

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: railScroll } = useScroll({
    target: railRef,
    offset: ['start end', 'end start'],
  });
  const railX = useTransform(railScroll, [0, 1], ['2%', '-14%']);

  const filteredProjects =
    selectedCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const getAccentByIndex = (idx: number) => {
    const colors = ['var(--primary)', 'var(--secondary)', 'var(--coral)'];
    return colors[idx % colors.length];
  };

  const liveHighlights = FEATURED_PROJECTS.filter((p) => p.playStore || (p.demo && p.demo !== p.github));

  return (
    <>
      <StackingPanel
        id="projects"
        ariaLabelledBy="projects-heading"
        zIndex={20}
        backgroundColor="var(--surface)"
        className="text-left"
      >
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span
                className="font-mono-code text-xs font-medium uppercase"
                style={{ color: 'var(--primary)' }}
              >
                02 / FEATURED PROJECTS
              </span>
              <h2 id="projects-heading" className="font-display font-bold text-4xl mt-2">
                <WordReveal text="Dynamic Project Showcase" highlightWords={['Showcase']} />
              </h2>
            </div>

            {/* Category Filter Buttons */}
            <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className="px-3.5 py-2 rounded-xl border-2 text-xs font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                    style={{
                      borderColor: active ? 'var(--primary)' : 'var(--border)',
                      backgroundColor: active ? 'var(--primary)' : 'var(--bg)',
                      color: active ? '#ffffff' : 'var(--text)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Horizontal Scroll-Driven Live Releases Showcase Strip */}
        <div
          ref={railRef}
          className="mb-10 overflow-hidden rounded-2xl border-2 p-4"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        >
          <p className="font-mono-code text-[11px] font-bold uppercase mb-3" style={{ color: 'var(--coral)' }}>
            LIVE RELEASES &amp; DEPLOYMENTS (SCROLL-LINKED)
          </p>
          <motion.div
            style={shouldReduceMotion ? undefined : { x: railX }}
            className="flex gap-4 w-max will-change-transform"
          >
            {liveHighlights.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedProject(item)}
                className="px-4 py-2.5 rounded-xl border-2 flex items-center gap-3 text-left transition-transform hover:-translate-y-0.5 cursor-pointer shrink-0"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.playStore ? 'var(--coral)' : 'var(--secondary)' }}
                />
                <div>
                  <p className="font-display font-bold text-xs">{item.title}</p>
                  <p className="font-mono-code text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {item.badgeLabel}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        </div>

        {/* Creative 3D Project Grid with Mask Image Reveals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => {
            const isLead = selectedCategory === 'All' && idx === 0;
            const indexStr = String(idx + 1).padStart(2, '0');
            const accent = getAccentByIndex(idx);

            return (
              <RevealCard
                key={project.id}
                delay={(idx % 3) * 0.08}
                className={`h-full ${isLead ? 'lg:col-span-2' : ''}`}
              >
                <article className="group card-3d rounded-2xl overflow-hidden flex flex-col justify-between h-full">
                  <div>
                    <div className="overflow-hidden border-b-2" style={{ borderColor: 'var(--border)' }}>
                      <MaskImageReveal
                        src={project.image}
                        alt={`${project.title} preview`}
                        delay={(idx % 3) * 0.06}
                        className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          isLead ? 'h-64' : 'h-56'
                        }`}
                      />
                    </div>

                    <div className="p-6 flex flex-col gap-3">
                      <span className="font-mono-code text-xs font-medium" style={{ color: accent }}>
                        {indexStr} · {project.badgeLabel || project.category.toUpperCase()}
                      </span>

                      <h3 className="font-display font-bold text-2xl">{project.title}</h3>

                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-md border text-[11px] font-mono-code font-medium"
                            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className="px-6 pb-6 pt-3 flex flex-wrap items-center gap-4 border-t-2"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-code text-xs font-semibold hover:underline inline-flex items-center gap-1"
                      style={{ color: 'var(--primary)' }}
                    >
                      <span>GitHub Repository ↗</span>
                    </a>

                    {project.playStore && (
                      <a
                        href={project.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-code text-xs font-semibold hover:underline inline-flex items-center gap-1"
                        style={{ color: 'var(--coral)' }}
                      >
                        <span>Google Play ↗</span>
                      </a>
                    )}

                    {project.demo && project.demo !== project.github && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-code text-xs font-semibold hover:underline inline-flex items-center gap-1"
                        style={{ color: 'var(--secondary)' }}
                      >
                        <span>Live Website ↗</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto inline-flex items-center gap-1 font-mono-code text-xs font-semibold hover:underline cursor-pointer"
                      style={{ color: 'var(--coral)' }}
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  </div>
                </article>
              </RevealCard>
            );
          })}
        </div>
      </StackingPanel>

      {/* Portal-rendered Modal */}
      {selectedProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="card-3d relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8 text-left"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-9 h-9 rounded-xl border-2 flex items-center justify-center cursor-pointer"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
              >
                <X className="w-4 h-4" />
              </button>

              <span
                className="font-mono-code text-xs font-bold uppercase"
                style={{ color: 'var(--primary)' }}
              >
                {selectedProject.category}
              </span>
              <h3 id="project-modal-title" className="font-display font-bold text-2xl sm:text-3xl mt-1 mb-4 pr-10">
                {selectedProject.title}
              </h3>

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-56 object-cover rounded-xl border-2 mb-5"
                style={{ borderColor: 'var(--border)' }}
              />

              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                {selectedProject.description}
              </p>
              {selectedProject.fullDetails && (
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text)' }}>
                  {selectedProject.fullDetails}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg border-2 font-mono-code text-xs font-medium"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t-2" style={{ borderColor: 'var(--border)' }}>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs text-white"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>View GitHub Repository</span>
                </a>

                {selectedProject.playStore && (
                  <a
                    href={selectedProject.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs text-white"
                    style={{ backgroundColor: 'var(--coral)' }}
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Google Play Store</span>
                  </a>
                )}

                {selectedProject.demo && selectedProject.demo !== selectedProject.github && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs border-2"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="ml-auto px-4 py-2.5 rounded-xl font-semibold text-xs border-2 cursor-pointer"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
