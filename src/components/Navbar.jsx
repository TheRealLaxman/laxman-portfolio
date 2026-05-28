import { useState, useEffect } from 'react';

const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050508]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-xs font-bold font-mono">
            LN
          </div>
          <span className="text-white font-semibold tracking-wide text-sm hidden sm:block group-hover:text-blue-300 transition-colors duration-300">
            Laxman Neupane
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link text-sm text-gray-400 hover:text-white transition-colors duration-300 font-mono tracking-wide"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="mailto:laxmanneupane007@gmail.com"
          className="hidden md:flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-400/5 px-4 py-2 text-sm text-blue-300 hover:bg-blue-400/10 hover:border-blue-400/50 transition-all duration-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse-slow" />
          Available
        </a>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-64' : 'max-h-0'}`}>
        <nav className="flex flex-col gap-1 px-6 pb-6 pt-2 border-t border-white/5">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-gray-400 hover:text-white py-2 transition-colors font-mono"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
