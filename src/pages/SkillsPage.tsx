import React, { useState } from 'react';
import { Code2, Cpu, Palette, Music, Layers } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolioData';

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
    <div className="bg-arch-grid min-h-[80vh]">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="animate-fade-up max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            Technical &amp; Creative Stack
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#141413] sm:text-4xl">
            Skills, AI Platforms &amp;{' '}
            <span className="font-serif font-normal italic text-[#1D4ED8]">
              Disciplines
            </span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5A5A56]">
            A balanced toolkit spanning core C programming, version control,
            seven modern AI-assisted development platforms, media editing tools,
            and formal Indian Classical Music training.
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
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'border-[#141413] bg-[#141413] text-[#FAF9F6] shadow-xs'
                    : 'border-[#E5E2DC] bg-white text-[#5A5A56] hover:border-[#141413] hover:text-[#141413]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const Logo = skill.Logo;
            return (
              <article
                key={skill.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#141413] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-2 transition-transform duration-300 group-hover:scale-110">
                      <Logo className="h-8 w-8" />
                    </div>
                    <span className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#5A5A56]">
                      {skill.role}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-[#141413] transition-colors group-hover:text-[#1D4ED8]">
                    {skill.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5A56]">
                    {skill.description}
                  </p>
                </div>

                {/* Subtle bottom accent bar on hover */}
                <div
                  className="mt-5 h-0.5 w-8 rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: skill.accentHex }}
                />
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
