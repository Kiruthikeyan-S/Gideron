import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ks_theme_03') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('ks_theme_03', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen antialiased"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
      >
        <ScrollProgress />
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <main id="main-content" className="relative overflow-x-clip">
          {/* 01. Home */}
          <Hero />
          {/* 02. Featured Projects */}
          <Projects />
          {/* 03. Technical Skills */}
          <Skills />
          {/* 04. About */}
          <About />
          {/* 05. Experience */}
          <Experience />
          {/* 06. Contact */}
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
