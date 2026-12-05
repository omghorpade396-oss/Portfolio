import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Award, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubLogo } from './BrandLogos';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E5E2DC] bg-[#F4F2EC]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#141413] text-xs font-bold text-[#FAF9F6]">
                {PERSONAL_INFO.initials}
              </div>
              <div>
                <p className="text-base font-bold text-[#141413]">
                  {PERSONAL_INFO.fullName}
                </p>
                <p className="font-mono text-xs text-[#5A5A56]">
                  {PERSONAL_INFO.department}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5A5A56]">
              Undergraduate engineering student at Tatyasaheb Kore Institute of
              Engineering and Technology (TKIET), Warananagar. Combining C
              fundamentals, AI-assisted development, and classical musical
              discipline.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D8D4CC] bg-white px-3 py-1 text-xs font-medium text-[#141413]">
              <Award className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>{PERSONAL_INFO.competition}</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5A5A56]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Overview', to: '/' },
                { label: 'Skills & AI Stack', to: '/skills' },
                { label: 'Achievements & Certificates', to: '/achievements' },
                { label: 'Interactive Resume', to: '/resume' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#141413]/80 transition-colors hover:text-[#1D4ED8]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5A5A56]">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="inline-flex items-center gap-2.5 text-[#141413]/85 transition-colors hover:text-[#1D4ED8]"
                >
                  <Phone className="h-4 w-4 text-[#5A5A56]" />
                  <span>{PERSONAL_INFO.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-[#141413]/85 transition-colors hover:text-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4 text-[#5A5A56]" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#141413]/85 transition-colors hover:text-[#1D4ED8]"
                >
                  <GitHubLogo className="h-4 w-4 text-[#141413]" />
                  <span>github.com/{PERSONAL_INFO.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#5A5A56]">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E5E2DC] pt-6 text-xs text-[#5A5A56] sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p className="font-mono">
            TKIET Warananagar &bull; CodeByte &bull; IEDC &bull; GDG on Campus
          </p>
        </div>
      </div>
    </footer>
  );
};
