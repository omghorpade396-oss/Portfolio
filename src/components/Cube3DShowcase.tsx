import React from 'react';
import { CLogo, GeminiLogo, AntigravityLogo, ShastriyaSangitLogo } from './BrandLogos';

export const Cube3DShowcase: React.FC = () => {
  return (
    <div className="scene-3d flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
      <div className="cube-3d relative h-28 w-28">
        {/* Front Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#059669]/40 bg-white/95 p-3 shadow-lg backdrop-blur-xs"
          style={{ transform: 'translateZ(56px)' }}
        >
          <CLogo className="h-9 w-9" />
          <span className="mt-2 font-mono text-[11px] font-bold text-[#059669]">
            C / Systems
          </span>
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#2563EB]/40 bg-white/95 p-3 shadow-lg backdrop-blur-xs"
          style={{ transform: 'rotateY(180deg) translateZ(56px)' }}
        >
          <GeminiLogo className="h-9 w-9" />
          <span className="mt-2 font-mono text-[11px] font-bold text-[#2563EB]">
            AI Stack
          </span>
        </div>

        {/* Right Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#D97706]/40 bg-[#FFFBEB]/95 p-3 shadow-lg backdrop-blur-xs"
          style={{ transform: 'rotateY(90deg) translateZ(56px)' }}
        >
          <ShastriyaSangitLogo className="h-9 w-9" />
          <span className="mt-2 font-mono text-[11px] font-bold text-[#B45309]">
            Sangit
          </span>
        </div>

        {/* Left Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#0F172A]/25 bg-white/95 p-3 shadow-lg backdrop-blur-xs"
          style={{ transform: 'rotateY(-90deg) translateZ(56px)' }}
        >
          <AntigravityLogo className="h-9 w-9" />
          <span className="mt-2 font-mono text-[11px] font-bold text-[#0F172A]">
            CodeByte
          </span>
        </div>

        {/* Top Face */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[#CBD5E1] bg-[#EFF6FF]"
          style={{ transform: 'rotateX(90deg) translateZ(56px)' }}
        >
          <span className="font-mono text-xs font-bold tracking-widest text-[#2563EB]">
            TKIET
          </span>
        </div>

        {/* Bottom Face */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[#CBD5E1] bg-[#ECFDF5]"
          style={{ transform: 'rotateX(-90deg) translateZ(56px)' }}
        >
          <span className="font-mono text-xs font-bold tracking-widest text-[#059669]">
            CSBS
          </span>
        </div>
      </div>
    </div>
  );
};
