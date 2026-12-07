import React, { useState } from 'react';
import { Terminal, Sparkles, Maximize2, X } from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';
import { PERSONAL_INFO } from '../data/portfolioData';

export const InteractivePortrait: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <Tilt3DCard
        maxTilt={10}
        glowColor="rgba(37, 99, 235, 0.18)"
        className="group relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-2.5 shadow-md transition-colors duration-300 dark:border-[#1F2737] dark:bg-[#11151E]"
      >
        <div
          onClick={() => setExpanded(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setExpanded(true);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Inspect portrait of Om Nitin Ghorapade"
          className="relative cursor-pointer overflow-hidden rounded-xl bg-[#EEF2F6] dark:bg-[#090B10]"
        >
          {/* Theme-Adaptive Studio Grading Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-[#2563EB]/12 via-transparent to-[#059669]/10 mix-blend-multiply transition-opacity duration-300 dark:from-[#10B981]/20 dark:via-transparent dark:to-[#3B82F6]/20 dark:mix-blend-screen"
          />

          {/* Subtle Studio Vignette for Dark Mode */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 dark:opacity-100"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, transparent 48%, rgba(9, 11, 16, 0.65) 100%)',
            }}
          />

          <img
            src="/images/om-portrait.png"
            alt={PERSONAL_INFO.fullName}
            className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] dark:brightness-95 dark:contrast-105"
          />

          {/* Top Left Code Marker */}
          <div className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-white/60 bg-white/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0F172A] shadow-2xs backdrop-blur-md dark:border-[#1F2737] dark:bg-[#090B10]/85 dark:text-[#10B981]">
            <Terminal className="h-3 w-3 text-[#2563EB] dark:text-[#10B981]" />
            <span>0xOM // CSBS</span>
          </div>

          {/* Top Right Expand Hint */}
          <div className="absolute right-3 top-3 z-20 flex h-7 w-7 items-center justify-center rounded-lg border border-white/60 bg-white/85 text-[#0F172A] opacity-0 shadow-2xs backdrop-blur-md transition-all duration-200 group-hover:opacity-100 dark:border-[#1F2737] dark:bg-[#090B10]/85 dark:text-[#F3F4F6]">
            <Maximize2 className="h-3.5 w-3.5" />
          </div>

          {/* Bottom Floating Status Bar */}
          <div className="absolute inset-x-3 bottom-3 z-20 rounded-xl border border-white/60 bg-white/90 px-3.5 py-2.5 shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5 dark:border-[#1F2737] dark:bg-[#0D1119]/90">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-[#0F172A] dark:text-[#F3F4F6]">
                  {PERSONAL_INFO.fullName}
                </p>
                <p className="font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                  CodeByte Technical Member &bull; TKIET
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2563EB] dark:bg-[#10B981]/15 dark:text-[#10B981]">
                <Sparkles className="h-2.5 w-2.5" />
                2026
              </span>
            </div>
          </div>
        </div>
      </Tilt3DCard>

      {/* Lightbox Modal on Click */}
      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/70 p-4 backdrop-blur-xs dark:bg-[#05070A]/85"
          onClick={() => setExpanded(false)}
          role="dialog"
          aria-modal="true"
          aria-label={PERSONAL_INFO.fullName}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-2xl animate-fade-up dark:border-[#1F2737] dark:bg-[#11151E]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#10B981]">
                {PERSONAL_INFO.fullName} // TKIET Warananagar
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 text-[#64748B] hover:text-[#0F172A] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#94A3B8] dark:hover:text-white"
                aria-label="Close portrait preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src="/images/om-portrait.png"
              alt={PERSONAL_INFO.fullName}
              className="w-full rounded-xl object-cover"
            />
          </div>
        </div>
      )}
    </>
  );
};
