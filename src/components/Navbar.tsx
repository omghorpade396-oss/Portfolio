import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, FileText, ArrowUpRight, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: '01. Overview', to: '/' },
  { label: '02. Skills', to: '/skills' },
  { label: '03. Achievements', to: '/achievements' },
  { label: '04. Resume', to: '/resume' },
  { label: '05. Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2737] bg-[#090B10]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#10B981]/40 bg-[#11151E] font-mono text-xs font-bold tracking-tight text-[#10B981] transition-transform duration-200 group-hover:-translate-y-0.5">
            {PERSONAL_INFO.initials}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#F3F4F6]">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="flex items-center gap-1 font-mono text-[11px] text-[#94A3B8]">
              <Terminal className="h-3 w-3 text-[#10B981]" />
              <span>CSBS &bull; TKIET</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]'
                    : 'text-[#94A3B8] hover:bg-[#11151E] hover:text-[#F3F4F6]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2737] bg-[#11151E] px-3.5 py-2 font-mono text-xs font-semibold text-[#F3F4F6] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981] hover:text-[#10B981]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume.pdf</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#1F2737] bg-[#11151E] p-2 text-[#F3F4F6] transition-colors hover:border-[#10B981] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1F2737] bg-[#090B10] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? 'border border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]'
                      : 'text-[#94A3B8] hover:bg-[#11151E] hover:text-[#F3F4F6]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
