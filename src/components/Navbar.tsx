import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Magnetic } from './motion/MotionPrimitives';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-[#0D0D0D]/88 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-tight text-[#F2F0EB] transition-colors hover:text-[#D96B27] sm:text-base"
        >
          {portfolioData.profile.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#8E8B82] transition-colors hover:text-[#F2F0EB]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Magnetic strength={0.22} className="hidden md:inline-block">
            <a
              href={portfolioData.profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F2F0EB] transition-colors hover:text-[#D96B27]"
            >
              <span>Resume</span>
              <span aria-hidden="true">↗</span>
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center text-[#F2F0EB] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[rgba(242,240,235,0.08)] bg-[#0D0D0D] px-5 pb-6 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[rgba(242,240,235,0.08)] py-3 text-sm text-[#8E8B82] transition-colors hover:text-[#F2F0EB]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={portfolioData.profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="pt-4 font-mono text-xs uppercase tracking-[0.12em] text-[#D96B27]"
            >
              Resume ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
