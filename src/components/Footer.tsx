import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Award, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubLogo } from './BrandLogos';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] font-mono text-xs font-bold text-white">
                {PERSONAL_INFO.initials}
              </div>
              <div>
                <p className="text-base font-bold text-[#0F172A]">
                  {PERSONAL_INFO.fullName}
                </p>
                <p className="font-mono text-xs text-[#64748B]">
                  {PERSONAL_INFO.department}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#475569]">
              B.Tech CSBS undergraduate at TKIET Warananagar. Combining C
              systems programming, AI-assisted engineering workflows, and three
              Praveshika levels of Shastriya Sangit.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
              <Award className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>{PERSONAL_INFO.competition}</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              // Navigation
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
                    className="text-[#475569] transition-colors hover:text-[#2563EB]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              // Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="inline-flex items-center gap-2.5 text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  <Phone className="h-4 w-4 text-[#2563EB]" />
                  <span>{PERSONAL_INFO.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  <Mail className="h-4 w-4 text-[#2563EB]" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#475569] transition-colors hover:text-[#2563EB]"
                >
                  <GitHubLogo className="h-4 w-4 text-[#0F172A]" />
                  <span>github.com/{PERSONAL_INFO.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#64748B]">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>&copy; 2026 {PERSONAL_INFO.fullName}. All rights reserved.</p>
          <p className="font-mono">
            TKIET Warananagar &bull; CodeByte &bull; IEDC &bull; GDG on Campus
          </p>
        </div>
      </div>
    </footer>
  );
};
