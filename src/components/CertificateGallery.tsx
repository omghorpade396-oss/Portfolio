import React, { useState, useEffect } from 'react';
import { Award, Maximize2, X, FileImage, CheckCircle2 } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolioData';

interface CertificateCardProps {
  cert: CertificateItem;
  onSelect: (cert: CertificateItem) => void;
}

const CertificateCard: React.FC<CertificateCardProps> = ({ cert, onSelect }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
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
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E5E2DC] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
    >
      {/* Certificate Visual Frame */}
      <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-[#E5E2DC] bg-[#F6F4EF]">
        {!imgFailed ? (
          <img
            src={cert.imagePath}
            alt={cert.title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          /* Refined Certificate Placeholder Frame */
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#FAF9F6] to-[#EFECE4] p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D4CC] bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#5A5A56]">
                <Award className="h-3 w-3 text-[#B45309]" />
                {cert.category}
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                {cert.year}
              </span>
            </div>

            <div className="my-auto border-y border-dashed border-[#D8D4CC] py-4 text-center">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#5A5A56]">
                Certificate of Achievement
              </p>
              <h4 className="mt-1 font-serif text-xl italic text-[#141413]">
                {cert.title}
              </h4>
              <p className="mt-1 text-xs font-medium text-[#5A5A56]">
                {cert.issuer}
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#5A5A56]">
              <span className="inline-flex items-center gap-1 font-mono">
                <FileImage className="h-3.5 w-3.5" />
                {cert.filename}
              </span>
              <span className="font-medium text-[#1D4ED8]">Ready for asset</span>
            </div>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#141413]/0 transition-colors duration-300 group-hover:bg-[#141413]/15">
          <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#141413] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5 text-[#1D4ED8]" />
            Inspect Certificate
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#1D4ED8]">
              {cert.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5A5A56]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" />
              Verified
            </span>
          </div>
          <h3 className="mt-1.5 text-base font-bold text-[#141413] transition-colors group-hover:text-[#1D4ED8]">
            {cert.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#5A5A56]">{cert.issuer}</p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A56]">
            {cert.description}
          </p>
        </div>
      </div>
    </article>
  );
};

export const CertificateGallery: React.FC = () => {
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [modalImgFailed, setModalImgFailed] = useState(false);

  useEffect(() => {
    setModalImgFailed(false);
  }, [selected]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CERTIFICATES.map((cert) => (
          <CertificateCard key={cert.id} cert={cert} onSelect={setSelected} />
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6] shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5E2DC] bg-white px-5 py-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#1D4ED8]">
                  {selected.category} &bull; {selected.year}
                </p>
                <h3 className="text-lg font-bold text-[#141413]">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-[#E5E2DC] p-2 text-[#5A5A56] transition-colors hover:bg-[#F2EFE9] hover:text-[#141413]"
                aria-label="Close certificate preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5">
              <div className="overflow-hidden rounded-xl border border-[#E5E2DC] bg-white">
                {!modalImgFailed ? (
                  <img
                    src={selected.imagePath}
                    alt={selected.title}
                    onError={() => setModalImgFailed(true)}
                    className="max-h-[60vh] w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6]">
                      <Award className="h-7 w-7 text-[#B45309]" />
                    </div>
                    <h4 className="mt-4 font-serif text-2xl italic text-[#141413]">
                      {selected.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#5A5A56]">
                      Issued by {selected.issuer}
                    </p>
                    <div className="mt-5 rounded-lg border border-dashed border-[#D8D4CC] bg-[#FAF9F6] px-4 py-2.5 font-mono text-xs text-[#5A5A56]">
                      Asset path: <span className="font-semibold text-[#141413]">{selected.filename}</span>
                    </div>
                  </div>
                )}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5A5A56]">
                {selected.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
