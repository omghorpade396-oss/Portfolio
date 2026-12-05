import React from 'react';
import { Award, CheckCircle2, FolderOpen } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { CertificateGallery } from '../components/CertificateGallery';

export const AchievementsPage: React.FC = () => {
  return (
    <div className="bg-arch-grid min-h-[80vh]">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="animate-fade-up max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B45309]">
            Milestones &amp; Credentials
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#141413] sm:text-4xl">
            Achievements &amp;{' '}
            <span className="font-serif font-normal italic text-[#1D4ED8]">
              Certificate Gallery
            </span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5A5A56]">
            Technical club leadership at TKIET, innovation challenges under IEDC
            &amp; IIT Bombay E-Cell, and formal Praveshika certifications in
            Shastriya Sangit.
          </p>
        </div>

        {/* Achievements Timeline Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E5E2DC] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8]">
                  <Award className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                <span className="font-mono text-xs text-[#5A5A56]">
                  {item.period}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-[#141413]">
                {item.title}
              </h2>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-[#5A5A56]">
                {item.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5A56]">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-[#E5E2DC] pt-4">
                {item.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#141413]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Certificate Showcase Section */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Official Documentation
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Certificates Showcase
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E5E2DC] bg-white px-3.5 py-2 font-mono text-xs text-[#5A5A56]">
              <FolderOpen className="h-4 w-4 text-[#1D4ED8]" />
              <span>public/certificates/*.jpg</span>
            </div>
          </div>

          <CertificateGallery />
        </div>
      </section>
    </div>
  );
};
