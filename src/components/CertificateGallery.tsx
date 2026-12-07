import React, { useState, useEffect } from 'react';
import {
  Award,
  Maximize2,
  X,
  FileImage,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Cpu,
  Music,
} from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';

type FilterType = 'all' | 'iedc' | 'music';

interface CertificateCardProps {
  cert: CertificateItem;
  onSelect: (cert: CertificateItem) => void;
}

const CertificateCard: React.FC<CertificateCardProps> = ({ cert, onSelect }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Tilt3DCard
      className="rounded-2xl border border-[#E2E8F0] bg-white shadow-xs transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-lg dark:border-[#1F2737] dark:bg-[#11151E] dark:hover:border-[#F59E0B]/50"
      glowColor="rgba(37, 99, 235, 0.1)"
    >
      <article
        onClick={() => onSelect(cert)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(cert);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`View certificate: ${cert.title}`}
        className="group flex h-full cursor-pointer flex-col focus:outline-none"
      >
        {/* Certificate Visual Frame */}
        <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#1F2737] dark:bg-[#0B0E15]">
          {!imgFailed ? (
            <img
              src={cert.imagePath}
              alt={cert.title}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-white to-[#F1F5F9] p-5 dark:from-[#11151E] dark:to-[#090B10]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#475569] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#94A3B8]">
                  <Award className="h-3 w-3 text-[#D97706] dark:text-[#F59E0B]" />
                  {cert.category}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#2563EB] dark:text-[#10B981]">
                  {cert.year}
                </span>
              </div>

              <div className="my-auto border-y border-dashed border-[#CBD5E1] py-4 text-center dark:border-[#1F2737]">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#64748B]">
                  Certificate of Achievement
                </p>
                <h4 className="mt-1 font-serif text-xl italic text-[#0F172A] dark:text-[#F3F4F6]">
                  {cert.title}
                </h4>
                <p className="mt-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  {cert.issuer}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                <span className="inline-flex items-center gap-1 font-mono">
                  <FileImage className="h-3.5 w-3.5" />
                  {cert.filename}
                </span>
                <span className="font-mono font-medium text-[#2563EB] dark:text-[#F59E0B]">
                  Ready for asset
                </span>
              </div>
            </div>
          )}

          {/* Top Floating Highlight Badge */}
          <div className="absolute left-3 top-3 z-10 rounded-lg border border-white/60 bg-white/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[#0F172A] shadow-xs backdrop-blur-md dark:border-[#1F2737] dark:bg-[#090B10]/85 dark:text-[#F59E0B]">
            {cert.badge}
          </div>

          {/* Hover Overlay */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0F172A]/0 transition-colors duration-300 group-hover:bg-[#0F172A]/20 dark:group-hover:bg-[#090B10]/45">
            <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 dark:border-[#F59E0B]/40 dark:bg-[#11151E]/95 dark:text-[#F3F4F6]">
              <Maximize2 className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#F59E0B]" />
              Inspect Certificate
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#F59E0B]">
                {cert.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#059669] dark:text-[#10B981]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {cert.year}
              </span>
            </div>
            <h3 className="mt-1.5 text-base font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-[#F3F4F6] dark:group-hover:text-[#F59E0B]">
              {cert.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              {cert.issuer}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {cert.description}
            </p>
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
};

export const CertificateGallery: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [modalImgFailed, setModalImgFailed] = useState(false);

  const visibleCerts =
    filter === 'all'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.filterGroup === filter);

  const selected = selectedIdx !== null ? visibleCerts[selectedIdx] ?? null : null;

  useEffect(() => {
    setModalImgFailed(false);
  }, [selectedIdx, filter]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleCerts.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCerts.length) % visibleCerts.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIdx, visibleCerts.length]);

  return (
    <>
      {/* Filter Pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { key: 'all' as FilterType, label: 'All Certificates', Icon: Layers },
          { key: 'iedc' as FilterType, label: 'IEDC & IIT Bombay', Icon: Cpu },
          { key: 'music' as FilterType, label: 'Shastriya Sangit', Icon: Music },
        ].map(({ key, label, Icon }) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setFilter(key);
                setSelectedIdx(null);
              }}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-all duration-200 ${
                active
                  ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm dark:border-[#F59E0B] dark:bg-[#F59E0B] dark:text-[#090B10]'
                  : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#1F2737] dark:bg-[#11151E] dark:text-[#94A3B8] dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleCerts.map((cert, idx) => (
          <CertificateCard
            key={cert.id}
            cert={cert}
            onSelect={() => setSelectedIdx(idx)}
          />
        ))}
      </div>

      {/* Lightbox Modal with Prev/Next */}
      {selected && selectedIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/70 p-4 backdrop-blur-xs dark:bg-[#05070A]/85"
          onClick={() => setSelectedIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl animate-fade-up dark:border-[#1F2737] dark:bg-[#11151E]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 dark:border-[#1F2737] dark:bg-[#0D1119]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#2563EB] dark:text-[#F59E0B]">
                  {selected.category} &bull; {selected.year}
                </p>
                <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F3F4F6]">
                  {selected.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + visibleCerts.length) % visibleCerts.length
                    )
                  }
                  className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#64748B] transition-colors hover:border-[#2563EB] hover:text-[#0F172A] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#94A3B8] dark:hover:border-[#F59E0B] dark:hover:text-white"
                  aria-label="Previous certificate"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % visibleCerts.length)
                  }
                  className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#64748B] transition-colors hover:border-[#2563EB] hover:text-[#0F172A] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#94A3B8] dark:hover:border-[#F59E0B] dark:hover:text-white"
                  aria-label="Next certificate"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  className="rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#64748B] transition-colors hover:border-[#2563EB] hover:text-[#0F172A] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#94A3B8] dark:hover:border-[#F59E0B] dark:hover:text-white"
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-5">
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#1F2737] dark:bg-[#090B10]">
                {!modalImgFailed ? (
                  <img
                    src={selected.imagePath}
                    alt={selected.title}
                    onError={() => setModalImgFailed(true)}
                    className="max-h-[60vh] w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white shadow-xs dark:border-[#1F2737] dark:bg-[#11151E]">
                      <Award className="h-7 w-7 text-[#D97706] dark:text-[#F59E0B]" />
                    </div>
                    <h4 className="mt-4 font-serif text-2xl italic text-[#0F172A] dark:text-[#F3F4F6]">
                      {selected.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
                      Issued by {selected.issuer}
                    </p>
                    <div className="mt-5 rounded-lg border border-dashed border-[#CBD5E1] bg-white px-4 py-2.5 font-mono text-xs text-[#475569] dark:border-[#1F2737] dark:bg-[#11151E] dark:text-[#94A3B8]">
                      Asset path: <span className="font-semibold text-[#2563EB] dark:text-[#F59E0B]">{selected.filename}</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {selected.description}
                </p>
                <span className="shrink-0 font-mono text-xs font-semibold text-[#2563EB] dark:text-[#F59E0B]">
                  {selectedIdx + 1} / {visibleCerts.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
