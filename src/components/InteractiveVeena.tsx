import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface SwaraString {
  id: string;
  swara: string;
  freq: number;
  y: number;
  color: string;
  label: string;
}

const STRINGS: SwaraString[] = [
  { id: 'sa', swara: 'Sa', freq: 261.63, y: 78, color: '#D97706', label: 'Shadja (261.6 Hz)' },
  { id: 're', swara: 'Re', freq: 293.66, y: 88, color: '#EA580C', label: 'Rishabha (293.7 Hz)' },
  { id: 'ga', swara: 'Ga', freq: 329.63, y: 98, color: '#059669', label: 'Gandhara (329.6 Hz)' },
  { id: 'ma', swara: 'Ma', freq: 349.23, y: 108, color: '#2563EB', label: 'Madhyama (349.2 Hz)' },
  { id: 'pa', swara: 'Pa', freq: 392.0, y: 118, color: '#F59E0B', label: 'Panchama (392.0 Hz)' },
];

export const InteractiveVeena: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const amplitudeRef = useRef<number>(14);
  const freqFactorRef = useRef<number>(1);
  const activeColorRef = useRef<string>('#D97706');

  const [pluckedId, setPluckedId] = useState<string | null>(null);
  const [activeSwara, setActiveSwara] = useState<SwaraString>(STRINGS[0]);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      amplitudeRef.current += (10 - amplitudeRef.current) * 0.035;
      const amp = amplitudeRef.current;
      const f = freqFactorRef.current;

      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const layerAmp = amp * (1 - layer * 0.25);
        const layerFreq = (0.015 + layer * 0.006) * f;
        const yOffset = height / 2;

        for (let x = 0; x <= width; x += 4) {
          const env = Math.sin((x / width) * Math.PI);
          const y =
            yOffset +
            Math.sin(x * layerFreq + phase + layer * 1.1) * layerAmp * env +
            Math.cos(x * layerFreq * 0.5 - phase * 0.7) * (layerAmp * 0.35) * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          layer === 0
            ? activeColorRef.current
            : layer === 1
            ? 'rgba(16, 185, 129, 0.45)'
            : 'rgba(37, 99, 235, 0.35)';
        ctx.lineWidth = layer === 0 ? 2.4 : 1.4;
        ctx.stroke();
      }

      phase += 0.045;
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animId);
  }, []);

  const playPluckTone = (freq: number) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

      osc.connect(gain);
      overtone.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 1.1);
      overtone.stop(now + 1.1);
    } catch {
      // ignore
    }
  };

  const handlePluck = (str: SwaraString) => {
    setActiveSwara(str);
    setPluckedId(str.id);
    amplitudeRef.current = 32;
    freqFactorRef.current = str.freq / 261.63;
    activeColorRef.current = str.color;
    playPluckTone(str.freq);

    window.setTimeout(() => {
      setPluckedId((prev) => (prev === str.id ? null : prev));
    }, 550);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-gradient-to-br from-[#FFFBEB] via-white to-[#EFF6FF]/60 p-6 shadow-sm transition-colors duration-300 dark:border-[#1F2737] dark:from-[#0D1119] dark:via-[#0D1119] dark:to-[#11151E] sm:p-8">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 dark:border-[#1F2737] sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#F59E0B]">
            <Music className="h-3.5 w-3.5" />
            <span>Shastriya Sangit &bull; Praveshika (3 Exams)</span>
          </div>
          <h3 className="mt-1.5 text-xl font-bold text-[#0F172A] dark:text-[#F3F4F6] sm:text-2xl">
            Interactive Veena &amp;{' '}
            <span className="font-serif font-normal italic text-[#D97706] dark:text-[#F59E0B]">
              Harmonic Fluidity
            </span>
          </h3>
          <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
            Hover or click any string below to pluck the Swara and excite the live harmonic wave.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-[#FDE68A] bg-[#FEF3C7]/70 px-3 py-1.5 font-mono text-xs font-semibold text-[#B45309] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#F59E0B]">
            {activeSwara.label}
          </div>
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
              soundEnabled
                ? 'border-[#059669]/40 bg-[#ECFDF5] text-[#059669] dark:border-[#10B981]/50 dark:bg-[#10B981]/15 dark:text-[#10B981]'
                : 'border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#94A3B8] dark:hover:text-white'
            }`}
            aria-label="Toggle synthesized Veena sound"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundEnabled ? 'Sound ON' : 'Sound OFF'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Veena SVG */}
      <div className="mt-6">
        <svg
          viewBox="0 0 820 190"
          className="w-full select-none"
          role="img"
          aria-label="Interactive Saraswati Veena with 5 playable Swara strings"
        >
          <defs>
            <radialGradient id="kudamGradDual" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="65%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </radialGradient>
            <linearGradient id="dandiGradDual" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="50%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>

          <circle cx="645" cy="142" r="24" fill="url(#kudamGradDual)" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="145" cy="100" rx="82" ry="68" fill="url(#kudamGradDual)" stroke="#78350F" strokeWidth="2" />
          <circle cx="145" cy="100" r="22" fill="#451A03" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="1.5" />
          <rect x="195" y="70" width="510" height="56" rx="8" fill="url(#dandiGradDual)" stroke="#78350F" strokeWidth="1.2" />

          {Array.from({ length: 14 }).map((_, i) => {
            const x = 235 + i * 32;
            return (
              <line
                key={i}
                x1={x}
                y1="72"
                x2={x}
                y2="124"
                stroke="#FEF3C7"
                strokeOpacity="0.6"
                strokeWidth="2"
              />
            );
          })}

          <rect x="172" y="73" width="10" height="50" rx="3" fill="#FEF3C7" />
          <path
            d="M705 70 C745 55, 780 65, 775 95 C770 115, 745 120, 738 102 C733 90, 750 85, 754 96"
            fill="none"
            stroke="#B45309"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {STRINGS.map((str) => {
            const isPlucked = pluckedId === str.id;
            const isActive = activeSwara.id === str.id;
            return (
              <g
                key={str.id}
                onMouseEnter={() => handlePluck(str)}
                onClick={() => handlePluck(str)}
                className="cursor-pointer"
              >
                <rect x="115" y={str.y - 5} width="600" height="10" fill="transparent" />
                <line
                  x1="120"
                  y1={str.y}
                  x2="705"
                  y2={str.y}
                  stroke={isActive ? '#FEF08A' : '#F8FAFC'}
                  strokeOpacity={isActive ? 1 : 0.7}
                  strokeWidth={isActive ? 2.4 : 1.3}
                  className={isPlucked ? 'animate-string-pluck' : ''}
                />
                <circle
                  cx="712"
                  cy={str.y}
                  r="4"
                  fill={isActive ? str.color : '#94A3B8'}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Swara Quick Buttons */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {STRINGS.map((str) => (
            <button
              key={str.id}
              type="button"
              onClick={() => handlePluck(str)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                activeSwara.id === str.id
                  ? 'border-[#D97706] bg-[#FEF3C7] text-[#B45309] shadow-2xs dark:border-[#F59E0B] dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]'
                  : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#D97706]/50 hover:text-[#0F172A] dark:border-[#1F2737] dark:bg-[#090B10] dark:text-[#94A3B8] dark:hover:border-[#F59E0B]/50 dark:hover:text-white'
              }`}
            >
              {str.swara}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-[#64748B]">
          Click or hover strings to resonate
        </span>
      </div>

      {/* Live Fluid Harmonic Wave Canvas */}
      <div className="mt-5 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white dark:border-[#1F2737] dark:bg-[#07090E]">
        <canvas
          ref={canvasRef}
          width={760}
          height={86}
          className="h-[86px] w-full"
        />
      </div>
    </div>
  );
};
