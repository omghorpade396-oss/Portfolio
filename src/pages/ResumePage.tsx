import React, { useState } from 'react';
import {
  Download,
  Printer,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PERSONAL_INFO, ACHIEVEMENTS } from '../data/portfolioData';
import { GitHubLogo } from '../components/BrandLogos';

export const ResumePage: React.FC = () => {
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const handleDownloadPdf = async () => {
    try {
      const res = await fetch(PERSONAL_INFO.resumePdfPath, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.resumePdfPath;
        link.download = PERSONAL_INFO.resumeFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setPdfNotice(null);
      } else {
        setPdfNotice(
          `Add your PDF at public/resume/${PERSONAL_INFO.resumeFilename} to enable direct PDF download. Meanwhile, you can use "Print / Save as PDF".`
        );
      }
    } catch {
      setPdfNotice(
        `Add your PDF at public/resume/${PERSONAL_INFO.resumeFilename} to enable direct PDF download.`
      );
    }
  };

  return (
    <div className="bg-code-grid min-h-[85vh] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Top Action Bar */}
        <div className="no-print mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#1F2737] bg-[#11151E] p-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
              // Curriculum Vitae
            </p>
            <h1 className="text-lg font-bold text-[#F3F4F6]">
              {PERSONAL_INFO.fullName} — Resume
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-xs font-bold text-[#04140E] transition-all hover:bg-[#34D399]"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#1F2737] bg-[#090B10] px-4 py-2.5 text-xs font-semibold text-[#F3F4F6] transition-colors hover:border-[#10B981] hover:text-[#10B981]"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {pdfNotice && (
          <div className="no-print mb-6 flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-4 py-3 text-xs text-[#FDE68A]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
            <span>{pdfNotice}</span>
          </div>
        )}

        {/* Crisp High-Contrast Printable Resume Sheet */}
        <article className="print-sheet animate-fade-up rounded-2xl border border-[#1F2737] bg-white p-8 text-[#141413] shadow-2xl sm:p-12">
          {/* Resume Header */}
          <header className="border-b-2 border-[#141413] pb-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#141413]">
                  {PERSONAL_INFO.fullName}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#059669]">
                  B.Tech in Computer Science &amp; Business Systems (CSBS) &bull;
                  CodeByte Technical Member
                </p>
              </div>
              <span className="font-mono text-xs text-[#5A5A56]">
                TKIET Warananagar
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#5A5A56]">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#141413]"
              >
                <Phone className="h-3.5 w-3.5 text-[#059669]" />
                <span>{PERSONAL_INFO.phoneFormatted}</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#141413]"
              >
                <Mail className="h-3.5 w-3.5 text-[#059669]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#141413]"
              >
                <GitHubLogo className="h-3.5 w-3.5 text-[#141413]" />
                <span>github.com/{PERSONAL_INFO.githubHandle}</span>
                <ExternalLink className="h-3 w-3 opacity-50" />
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#059669]" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </div>
          </header>

          {/* Profile Summary */}
          <section className="mt-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#141413]">
              Profile Summary
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Dedicated Computer Science &amp; Business Systems (CSBS)
              undergraduate at TKIET Warananagar with a strong foundation in C
              programming, GitHub version control, and modern AI-assisted
              development workflows. Selected Technical Member of the CodeByte
              Coding Club and active participant in IEDC innovation challenges,
              complemented by 3 completed Praveshika examinations in Shastriya
              Sangit.
            </p>
          </section>

          {/* Education */}
          <section className="mt-7 border-t border-[#E5E7EB] pt-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#141413]">
              Education
            </h3>
            <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <h4 className="text-base font-bold text-[#141413]">
                  B.Tech — Computer Science &amp; Business Systems (CSBS)
                </h4>
                <p className="text-sm text-[#4B5563]">
                  {PERSONAL_INFO.college}
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#059669]">
                Pursuing
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#4B5563]">
              Curriculum designed in partnership with TCS (Tata Consultancy
              Services), integrating core computer science with business systems
              and analytical problem-solving.
            </p>
          </section>

          {/* Technical & Creative Skills */}
          <section className="mt-7 border-t border-[#E5E7EB] pt-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#141413]">
              Technical &amp; Creative Skills
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase text-[#059669]">
                  Programming &amp; Dev Tools
                </p>
                <p className="mt-1 font-medium text-[#141413]">
                  C Language, VS Code, Code::Blocks, Basic GitHub
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase text-[#2563EB]">
                  AI-Assisted / Vibe Coding
                </p>
                <p className="mt-1 font-medium text-[#141413]">
                  Google AI Studio, Antigravity, Gemini, Claude, ChatGPT,
                  DeepSeek, Kimi
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase text-[#059669]">
                  Media &amp; Visual Editing
                </p>
                <p className="mt-1 font-medium text-[#141413]">
                  Adobe Express, VN Editor, Canva
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
                <p className="font-mono text-[11px] font-semibold uppercase text-[#B45309]">
                  Classical Arts
                </p>
                <p className="mt-1 font-medium text-[#141413]">
                  Shastriya Sangit — Praveshika (3 Exams Completed)
                </p>
              </div>
            </div>
          </section>

          {/* Leadership, Events & Achievements */}
          <section className="mt-7 border-t border-[#E5E7EB] pt-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#141413]">
              Leadership, Events &amp; Certifications
            </h3>
            <div className="mt-4 space-y-4">
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.id}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h4 className="text-sm font-bold text-[#141413]">
                      {ach.title}{' '}
                      <span className="font-normal text-[#4B5563]">
                        — {ach.organization}
                      </span>
                    </h4>
                    <span className="font-mono text-[11px] text-[#4B5563]">
                      {ach.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1">
                    {ach.highlights.slice(0, 2).map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-[#4B5563]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
