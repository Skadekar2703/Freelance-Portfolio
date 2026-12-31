import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', sectionId: 'about' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Projects', sectionId: 'projects' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (sectionId === 'contact') {
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    navigate(`/#${sectionId}`);
  };

  return (
    <header className="pointer-events-none sticky top-0 z-50 w-full">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        {/* Top-Left Corner Pill: Brand + Download Resume */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/10 bg-[#0D0F0D]/85 p-1.5 pl-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          <Link
            to="/"
            className="group flex items-center gap-2 font-display text-sm font-bold tracking-tight text-white transition-colors sm:text-base"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#39FF88] shadow-[0_0_10px_#39FF88] transition-transform duration-300 group-hover:scale-125" />
            <span>
              SOHAM<span className="text-[#39FF88]">.DEV</span>
            </span>
          </Link>

          <a
            href="/resume/Soham_Kadekar_Freelance_Resume.pdf"
            download="Soham_Kadekar_Freelance_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#39FF88] px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#050505] transition-all duration-200 hover:bg-[#52ff98] hover:shadow-[0_0_18px_rgba(57,255,136,0.4)] sm:px-4"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Download</span>
            <span className="sm:hidden">Resume</span>
          </a>
        </div>

        {/* Top-Right Corner Pill (Desktop): Nav Links + Contact CTA */}
        <div className="pointer-events-auto hidden items-center gap-5 rounded-full border border-white/10 bg-[#0D0F0D]/85 p-1.5 pl-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl md:flex">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.sectionId}>
                <a
                  href={`/#${link.sectionId}`}
                  onClick={(e) => handleNavClick(e, link.sectionId)}
                  className="text-xs font-medium uppercase tracking-wider text-zinc-300 transition-colors duration-200 hover:text-[#39FF88]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#39FF88] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#050505] transition-all duration-200 hover:bg-[#52ff98] hover:shadow-[0_0_18px_rgba(57,255,136,0.4)]"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Top-Right Corner Pill (Mobile Hamburger) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#0D0F0D]/90 text-zinc-200 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-colors hover:border-[#39FF88]/50 hover:text-[#39FF88] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="pointer-events-auto mx-4 overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F0D]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.sectionId}
                  href={`/#${link.sectionId}`}
                  onClick={(e) => handleNavClick(e, link.sectionId)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-[#121512] hover:text-[#39FF88]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#39FF88] px-4 py-2.5 text-sm font-bold text-[#050505] transition-all hover:bg-[#52ff98]"
              >
                <span>Contact</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
