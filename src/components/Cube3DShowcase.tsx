import React from 'react';
import { CLogo, GeminiLogo, AntigravityLogo, ShastriyaSangitLogo } from './BrandLogos';

export const Cube3DShowcase: React.FC = () => {
  return (
    <div className="scene-3d flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
      <div className="cube-3d relative h-28 w-28">
        {/* Front Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#059669]/40 bg-white/95 p-3 shadow-lg backdrop-blur-xs dark:border-[#10B981]/40 dark:bg-[#11151E]/95"
          style={{ transform: 'translateZ(56px)' }}
        >
          <CLogo className="h-9 w-9" />
          <span className="mt-2 font-mono text-[11px] font-bold text-[#059669] dark:text-[#10B981]">
            C / Systems
          </span>
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#2563EB]/40 bg-white/95 p-3 shadow-lg backdrop-blur-xs dark:border-[#3B82F6]/40 dark:bg-[#11151E]/95"
          style={{ transform: 'rotateY(180deg) translateZ(56px)' }}
        >
          <GeminiLogo className="h-9 w-9" />
          <span className="mt-2 font-mono text-[11px] font-bold text-[#2563EB] dark:text-[#3B82F6]">
            AI Stack
          </span>
        </div>

        {/* Right Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#D97706]/40 bg-[#FFFBEB]/95 p-3 shadow-lg backdrop-blur-xs dark:border-[#F59E0B]/40 dark:bg-[#11151E]/95"
          style={{ transform: 'rotateY(90deg) translateZ(56px)' }}
        >
          <ShastriyaSangitLogo className="h-9 w-9" />
          <span className="mt-2 font-mono text-[11px] font-bold text-[#B45309] dark:text-[#F59E0B]">
            Sangit
          </span>
        </div>

        {/* Left Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#0F172A]/25 bg-white/95 p-3 shadow-lg backdrop-blur-xs dark:border-[#94A3B8]/40 dark:bg-[#11151E]/95"
          style={{ transform: 'rotateY(-90deg) translateZ(56px)' }}
        >
          <AntigravityLogo className="h-9 w-9" />
          <span className="mt-2 font-mono text-[11px] font-bold text-[#0F172A] dark:text-[#F3F4F6]">
            CodeByte
          </span>
        </div>

        {/* Top Face */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[#CBD5E1] bg-[#EFF6FF] dark:border-[#1F2737] dark:bg-[#0D1119]"
          style={{ transform: 'rotateX(90deg) translateZ(56px)' }}
        >
          <span className="font-mono text-xs font-bold tracking-widest text-[#2563EB] dark:text-[#10B981]">
            TKIET
          </span>
        </div>

        {/* Bottom Face */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[#CBD5E1] bg-[#ECFDF5] dark:border-[#1F2737] dark:bg-[#0D1119]"
          style={{ transform: 'rotateX(-90deg) translateZ(56px)' }}
        >
          <span className="font-mono text-xs font-bold tracking-widest text-[#059669] dark:text-[#F59E0B]">
            CSBS
          </span>
        </div>
      </div>
    </div>
  );
};
