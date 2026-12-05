import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      let cumulativeTop = 0;

      for (let i = 0; i < NAV_LINKS.length; i++) {
        const el = document.getElementById(NAV_LINKS[i].href.substring(1));
        if (!el) continue;
        const nextTop = cumulativeTop + el.offsetHeight;
        if (scrollPosition >= cumulativeTop && scrollPosition < nextTop) {
          setActiveSection(NAV_LINKS[i].href.substring(1));
          break;
        }
        cumulativeTop = nextTop;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const index = NAV_LINKS.findIndex((l) => l.href.substring(1) === targetId);
    if (index <= 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileMenuOpen(false);
      return;
    }

    let top = 0;
    for (let i = 0; i < index; i++) {
      const prevEl = document.getElementById(NAV_LINKS[i].href.substring(1));
      if (prevEl) top += prevEl.offsetHeight;
    }
    window.scrollTo({ top, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-[80] border-b-2 backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, '#home')}
          className="font-display font-bold text-xl flex items-center gap-2"
        >
          <span
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-white font-bold text-sm"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            KS.
          </span>
        </a>

        {/* Animated Navigation Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1.5 p-1 rounded-xl border-2"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                style={{ color: isActive ? '#ffffff' : 'var(--text)' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg"
                    style={{ backgroundColor: 'var(--primary)' }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            id="theme-toggle"
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle light and dark theme"
            className="w-10 h-10 rounded-xl border-2 flex items-center justify-center cursor-pointer transition-transform hover:-translate-y-0.5"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <button
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Open menu"
            className="md:hidden w-10 h-10 rounded-xl border-2 flex items-center justify-center cursor-pointer"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden px-6 py-4 border-t-2"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3 text-sm font-semibold">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="py-1"
                style={{ color: activeSection === link.href.substring(1) ? 'var(--primary)' : 'var(--text)' }}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
