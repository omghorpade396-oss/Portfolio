import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Overview', to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#141413] text-xs font-bold tracking-tight text-[#FAF9F6] transition-transform duration-200 group-hover:-translate-y-0.5">
            {PERSONAL_INFO.initials}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#141413]">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="font-mono text-[11px] text-[#5A5A56]">
              CSBS &bull; TKIET Warananagar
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
                `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#141413] text-[#FAF9F6]'
                    : 'text-[#5A5A56] hover:bg-[#EFECE6] hover:text-[#141413]'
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D4CC] bg-white px-3.5 py-2 text-xs font-semibold text-[#141413] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#E5E2DC] bg-white p-2 text-[#141413] transition-colors hover:bg-[#F2EFE9] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E2DC] bg-[#FAF9F6] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#141413] text-[#FAF9F6]'
                      : 'text-[#5A5A56] hover:bg-[#EFECE6] hover:text-[#141413]'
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
