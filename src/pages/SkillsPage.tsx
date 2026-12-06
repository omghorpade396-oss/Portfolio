import React, { useState } from 'react';
import { Code2, Cpu, Palette, Music, Layers, Terminal } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolioData';
import { Tilt3DCard } from '../components/Tilt3DCard';

type FilterKey = 'all' | SkillItem['category'];

const FILTERS: { key: FilterKey; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { key: 'all', label: 'All Capabilities', Icon: Layers },
  { key: 'programming', label: 'Programming & Dev', Icon: Code2 },
  { key: 'ai', label: 'AI & Vibe Coding', Icon: Cpu },
  { key: 'creative', label: 'Creative & Media', Icon: Palette },
  { key: 'cultural', label: 'Classical Arts', Icon: Music },
];

export const SkillsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredSkills =
    activeFilter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <div className="bg-code-grid min-h-[80vh]">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="animate-fade-up max-w-3xl">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#10B981]">
            <Terminal className="h-3.5 w-3.5" />
            <span>// Technical &amp; Creative Stack</span>
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F3F4F6] sm:text-4xl">
            Skills, AI Platforms &amp;{' '}
            <span className="font-serif font-normal italic text-[#10B981]">
              Disciplines
            </span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
            A systematic toolkit uniting C language fundamentals, version
            control, seven AI-assisted engineering platforms, media editing,
            and formal Shastriya Sangit training.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="animate-fade-up animate-delay-100 mt-8 flex flex-wrap gap-2">
          {FILTERS.map(({ key, label, Icon }) => {
            const isActive = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'border-[#10B981] bg-[#10B981] text-[#04140E] shadow-sm'
                    : 'border-[#1F2737] bg-[#11151E] text-[#94A3B8] hover:border-[#334155] hover:text-[#F3F4F6]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Skills Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const Logo = skill.Logo;
            return (
              <Tilt3DCard
                key={skill.id}
                maxTilt={10}
                glowColor={`${skill.accentHex}33`}
                className="group flex flex-col justify-between rounded-2xl border border-[#1F2737] bg-[#11151E] p-6 transition-colors duration-300 hover:border-[#334155]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#1F2737] bg-[#090B10] p-2 transition-transform duration-300 group-hover:scale-110">
                      <Logo className="h-8 w-8" />
                    </div>
                    <span className="rounded-full border border-[#1F2737] bg-[#090B10] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#94A3B8]">
                      {skill.role}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-[#F3F4F6] transition-colors group-hover:text-[#10B981]">
                    {skill.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {skill.description}
                  </p>
                </div>

                <div
                  className="mt-5 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: skill.accentHex }}
                />
              </Tilt3DCard>
            );
          })}
        </div>
      </section>
    </div>
  );
};
