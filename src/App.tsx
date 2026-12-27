import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSkills } from './components/AboutSkills';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('pg-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('pg-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-screen selection:bg-cyan-500/25 selection:text-[var(--accent-cyan)]">
      {/* Ambient Background Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="bg-dot-matrix absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
        <div
          className="absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, rgba(16, 185, 129, 0.06) 50%, transparent 75%)',
          }}
        />
      </div>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <AboutSkills />
        <Projects />
        <Timeline />
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;
