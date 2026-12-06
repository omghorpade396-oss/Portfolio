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
  { id: 'sa', swara: 'Sa', freq: 261.63, y: 78, color: '#F59E0B', label: 'Shadja (261.6 Hz)' },
  { id: 're', swara: 'Re', freq: 293.66, y: 88, color: '#FBBF24', label: 'Rishabha (293.7 Hz)' },
  { id: 'ga', swara: 'Ga', freq: 329.63, y: 98, color: '#10B981', label: 'Gandhara (329.6 Hz)' },
  { id: 'ma', swara: 'Ma', freq: 349.23, y: 108, color: '#3B82F6', label: 'Madhyama (349.2 Hz)' },
  { id: 'pa', swara: 'Pa', freq: 392.0, y: 118, color: '#F59E0B', label: 'Panchama (392.0 Hz)' },
];

export const InteractiveVeena: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const amplitudeRef = useRef<number>(14);
  const freqFactorRef = useRef<number>(1);
  const activeColorRef = useRef<string>('#F59E0B');

  const [pluckedId, setPluckedId] = useState<string | null>(null);
  const [activeSwara, setActiveSwara] = useState<SwaraString>(STRINGS[0]);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Smooth 60fps fluid harmonic wave animation on Canvas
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

      // Decay amplitude gently back to ambient fluid motion
      amplitudeRef.current += (10 - amplitudeRef.current) * 0.035;
      const amp = amplitudeRef.current;
      const f = freqFactorRef.current;

      // Draw 3 layered fluid waves
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const layerAmp = amp * (1 - layer * 0.25);
        const layerFreq = (0.015 + layer * 0.006) * f;
        const yOffset = height / 2;

        for (let x = 0; x <= width; x += 4) {
          const env = Math.sin((x / width) * Math.PI); // Taper at edges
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
            : 'rgba(59, 130, 246, 0.3)';
        ctx.lineWidth = layer === 0 ? 2.2 : 1.3;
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
      // Audio playback blocked or unavailable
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
    <div className="relative overflow-hidden rounded-2xl border border-[#1F2737] bg-[#0D1119] p-6 sm:p-8">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#1F2737] pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
            <Music className="h-3.5 w-3.5" />
            <span>Shastriya Sangit &bull; Praveshika (3 Exams)</span>
          </div>
          <h3 className="mt-1.5 text-xl font-bold text-[#F3F4F6] sm:text-2xl">
            Interactive Veena &amp;{' '}
            <span className="font-serif font-normal italic text-[#F59E0B]">
              Harmonic Fluidity
            </span>
          </h3>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Hover or click any string below to pluck the Swara and excite the live harmonic wave.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-[#1F2737] bg-[#090B10] px-3 py-1.5 font-mono text-xs text-[#F59E0B]">
            {activeSwara.label}
          </div>
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
              soundEnabled
                ? 'border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]'
                : 'border-[#1F2737] bg-[#090B10] text-[#94A3B8] hover:text-white'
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
            <radialGradient id="kudamGrad" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="65%" stopColor="#78350F" />
              <stop offset="100%" stopColor="#451A03" />
            </radialGradient>
            <linearGradient id="dandiGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="50%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>

          {/* Secondary Resonator (Sorai / Tumbi) */}
          <circle cx="645" cy="142" r="24" fill="url(#kudamGrad)" stroke="#F59E0B" strokeOpacity="0.35" strokeWidth="1.5" />

          {/* Main Resonator Bowl (Kudam) */}
          <ellipse cx="145" cy="100" rx="82" ry="68" fill="url(#kudamGrad)" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="145" cy="100" r="22" fill="#090B10" fillOpacity="0.55" stroke="#F59E0B" strokeOpacity="0.4" strokeWidth="1.5" />

          {/* Fretboard Neck (Dandi) */}
          <rect x="195" y="70" width="510" height="56" rx="8" fill="url(#dandiGrad)" stroke="#F59E0B" strokeOpacity="0.3" strokeWidth="1.2" />

          {/* Frets (Melam) */}
          {Array.from({ length: 14 }).map((_, i) => {
            const x = 235 + i * 32;
            return (
              <line
                key={i}
                x1={x}
                y1="72"
                x2={x}
                y2="124"
                stroke="#FDE68A"
                strokeOpacity="0.35"
                strokeWidth="2"
              />
            );
          })}

          {/* Bridge (Ghoda) */}
          <rect x="172" y="73" width="10" height="50" rx="3" fill="#FDE68A" fillOpacity="0.8" />

          {/* Yali Scroll Head */}
          <path
            d="M705 70 C745 55, 780 65, 775 95 C770 115, 745 120, 738 102 C733 90, 750 85, 754 96"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Interactive 5 Swara Strings */}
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
                {/* Invisible wider hit target for effortless hover/tap */}
                <rect x="115" y={str.y - 5} width="600" height="10" fill="transparent" />

                {/* Actual String */}
                <line
                  x1="120"
                  y1={str.y}
                  x2="705"
                  y2={str.y}
                  stroke={isActive ? str.color : '#E2E8F0'}
                  strokeOpacity={isActive ? 1 : 0.45}
                  strokeWidth={isActive ? 2.2 : 1.2}
                  className={isPlucked ? 'animate-string-pluck' : ''}
                />

                {/* Peg */}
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
                  ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]'
                  : 'border-[#1F2737] bg-[#090B10] text-[#94A3B8] hover:border-[#F59E0B]/50 hover:text-white'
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
      <div className="mt-5 overflow-hidden rounded-xl border border-[#1F2737] bg-[#07090E]">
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
