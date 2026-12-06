import React from 'react';
import { Award, CheckCircle2, FolderOpen } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { CertificateGallery } from '../components/CertificateGallery';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { InteractiveVeena } from '../components/InteractiveVeena';

export const AchievementsPage: React.FC = () => {
  return (
    <div className="bg-code-grid min-h-[80vh]">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="animate-fade-up max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#F59E0B]">
            // Milestones &amp; Credentials
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F3F4F6] sm:text-4xl">
            Achievements &amp;{' '}
            <span className="font-serif font-normal italic text-[#2563EB] dark:text-[#F59E0B]">
              Certificate Gallery
            </span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Technical club leadership at TKIET, innovation challenges under IEDC
            &amp; IIT Bombay E-Cell, and formal Praveshika certifications in
            Shastriya Sangit.
          </p>
        </div>

        {/* Achievements 3D Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item) => (
            <Tilt3DCard
              key={item.id}
              maxTilt={7}
              glowColor={
                item.category === 'Classical Arts'
                  ? 'rgba(217, 119, 6, 0.12)'
                  : 'rgba(37, 99, 235, 0.12)'
              }
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs dark:border-[#1F2737] dark:bg-[#11151E]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#10B981]">
                  <Award className="h-3.5 w-3.5 text-[#D97706] dark:text-[#F59E0B]" />
                  {item.category}
                </span>
                <span className="font-mono text-xs text-[#64748B]">
                  {item.period}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-[#0F172A] dark:text-[#F3F4F6]">
                {item.title}
              </h2>
              <p className="mt-0.5 font-mono text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                {item.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 dark:border-[#1F2737]">
                {item.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669] dark:text-[#10B981]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Tilt3DCard>
          ))}
        </div>

        {/* Interactive Veena Showcase */}
        <div className="mt-12">
          <InteractiveVeena />
        </div>

        {/* Certificate Showcase Section */}
        <div className="mt-14">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 dark:border-[#1F2737] sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#10B981]">
                // Official Documentation
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F3F4F6] sm:text-3xl">
                Certificates Showcase
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 font-mono text-xs text-[#475569] shadow-2xs dark:border-[#1F2737] dark:bg-[#11151E] dark:text-[#94A3B8]">
              <FolderOpen className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]" />
              <span>public/certificates/*.jpg</span>
            </div>
          </div>

          <CertificateGallery />
        </div>
      </section>
    </div>
  );
};
