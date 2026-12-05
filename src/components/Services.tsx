import React from 'react';
import { Brain, Code, Layout, Eye, Database, Smartphone } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="w-5 h-5" style={{ color: 'var(--primary)' }} aria-hidden="true" />;
      case 'Code':
        return <Code className="w-5 h-5" style={{ color: 'var(--secondary)' }} aria-hidden="true" />;
      case 'Layout':
        return <Layout className="w-5 h-5" style={{ color: 'var(--coral)' }} aria-hidden="true" />;
      case 'Eye':
        return <Eye className="w-5 h-5" style={{ color: 'var(--primary)' }} aria-hidden="true" />;
      case 'Database':
        return <Database className="w-5 h-5" style={{ color: 'var(--secondary)' }} aria-hidden="true" />;
      default:
        return <Smartphone className="w-5 h-5" style={{ color: 'var(--coral)' }} aria-hidden="true" />;
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 border-t-2 text-left"
      style={{ borderColor: 'var(--border)' }}
    >
      <Reveal>
        <span
          className="font-mono-code text-xs font-medium uppercase"
          style={{ color: 'var(--primary)' }}
        >
          07 / SERVICES
        </span>
        <h2 id="services-heading" className="font-display font-bold text-4xl mt-2 mb-10">
          What I Build
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {SERVICES.map((service, idx) => (
          <RevealCard key={service.title} delay={(idx % 3) * 0.07} className="h-full">
            <article className="card-3d rounded-2xl p-6 flex flex-col gap-3 h-full">
            <div
              className="w-10 h-10 rounded-xl border-2 flex items-center justify-center"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
            >
              {getIcon(service.icon)}
            </div>
            <h3 className="font-display font-bold text-xl">{service.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {service.description}
            </p>
            </article>
          </RevealCard>
        ))}
      </div>
    </section>
  );
};
