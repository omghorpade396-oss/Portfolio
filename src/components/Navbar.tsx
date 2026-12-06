import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, FileText, ArrowUpRight, Terminal, Sun, Moon } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { label: '01. Overview', to: '/' },
  { label: '02. Skills', to: '/skills' },
  { label: '03. Achievements', to: '/achievements' },
  { label: '04. Resume', to: '/resume' },
  { label: '05. Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/85 backdrop-blur-md transition-colors duration-300 dark:border-[#1F2737] dark:bg-[#090B10]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] font-mono text-xs font-bold tracking-tight text-white shadow-xs transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#2563EB] dark:border dark:border-[#10B981]/40 dark:bg-[#11151E] dark:text-[#10B981] dark:group-hover:bg-[#10B981] dark:group-hover:text-[#04140E]">
            {PERSONAL_INFO.initials}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#0F172A] dark:text-[#F3F4F6]">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="flex items-center gap-1 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              <Terminal className="h-3 w-3 text-[#2563EB] dark:text-[#10B981]" />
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
                    ? 'bg-[#2563EB] text-white shadow-xs dark:border dark:border-[#10B981]/40 dark:bg-[#10B981]/15 dark:text-[#10B981]'
                    : 'text-[#475569] hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:bg-[#11151E] dark:hover:text-[#F3F4F6]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Controls: Theme Toggle + Resume */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 font-mono text-xs font-semibold text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#1F2737] dark:bg-[#11151E] dark:text-[#F3F4F6] dark:hover:border-[#10B981] dark:hover:text-[#10B981]"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>Light</span>
              </>
            )}
          </button>

          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#1F2737] dark:bg-[#11151E] dark:text-[#F3F4F6] dark:hover:border-[#10B981] dark:hover:text-[#10B981]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume.pdf</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </Link>
        </div>

        {/* Mobile Controls: Theme Toggle + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#0F172A] transition-colors hover:border-[#2563EB] dark:border-[#1F2737] dark:bg-[#11151E] dark:text-[#F3F4F6] dark:hover:border-[#10B981]"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4 text-[#2563EB]" />
            ) : (
              <Sun className="h-4 w-4 text-[#F59E0B]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#0F172A] transition-colors hover:border-[#2563EB] dark:border-[#1F2737] dark:bg-[#11151E] dark:text-[#F3F4F6] dark:hover:border-[#10B981]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 dark:border-[#1F2737] dark:bg-[#090B10] md:hidden">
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
                      ? 'bg-[#2563EB] text-white dark:border dark:border-[#10B981]/40 dark:bg-[#10B981]/15 dark:text-[#10B981]'
                      : 'text-[#475569] hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:bg-[#11151E] dark:hover:text-[#F3F4F6]'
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
