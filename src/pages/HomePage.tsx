import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Code2,
  FileText,
  GraduationCap,
  Layers,
  Music,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO, SKILLS, ACHIEVEMENTS } from '../data/portfolioData';
import { GitHubLogo } from '../components/BrandLogos';
import { useReveal } from '../hooks/useReveal';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { InteractiveCodeTerminal } from '../components/InteractiveCodeTerminal';
import { InteractiveVeena } from '../components/InteractiveVeena';
import { Cube3DShowcase } from '../components/Cube3DShowcase';

export const HomePage: React.FC = () => {
  const highlightsReveal = useReveal();
  const veenaReveal = useReveal();
  const stackReveal = useReveal();
  const achievementsReveal = useReveal();

  return (
    <div className="bg-code-grid">
      {/* Hero Section */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1F2737] bg-[#11151E] px-3.5 py-1.5 text-xs font-medium text-[#F3F4F6]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
            <span className="font-mono text-[#10B981]">
              {PERSONAL_INFO.competition}
            </span>
          </div>
          <span className="font-mono text-xs text-[#64748B]">
            // status: active_builder &bull; tkiet_warana
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <h1 className="animate-fade-up animate-delay-100 text-4xl font-extrabold tracking-tight text-[#F3F4F6] sm:text-5xl lg:leading-[1.08]">
              Engineering Logic.{' '}
              <span className="font-serif font-normal italic text-[#10B981]">
                AI Velocity.
              </span>{' '}
              <span className="text-[#F59E0B]">Classical</span> Discipline.
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-5 text-base leading-relaxed text-[#94A3B8]">
              I am{' '}
              <strong className="font-semibold text-[#F3F4F6]">
                {PERSONAL_INFO.fullName}
              </strong>
              , pursuing{' '}
              <strong className="font-semibold text-[#F3F4F6]">
                B.Tech in CSBS
              </strong>{' '}
              at TKIET Warananagar. As a{' '}
              <strong className="font-semibold text-[#10B981]">
                CodeByte Technical Member
              </strong>
              , I fuse C programming, modern AI-assisted engineering, and three
              Praveshika levels of Shastriya Sangit.
            </p>

            {/* 3D Rotating Core Cube + Quick Actions */}
            <div className="animate-fade-up animate-delay-300 mt-7 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Cube3DShowcase />

              <div className="flex flex-col gap-3">
                <Link
                  to="/resume"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-bold text-[#04140E] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#34D399]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Interactive Resume</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/achievements"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F2737] bg-[#11151E] px-5 py-3 text-sm font-semibold text-[#F3F4F6] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F59E0B] hover:text-[#F59E0B]"
                >
                  <Award className="h-4 w-4 text-[#F59E0B]" />
                  <span>Certificates</span>
                </Link>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F2737] bg-[#0D1119] px-5 py-2.5 text-xs font-mono font-medium text-[#94A3B8] transition-all duration-200 hover:border-[#3B82F6] hover:text-white"
                >
                  <GitHubLogo className="h-4 w-4" />
                  <span>@{PERSONAL_INFO.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Live Interactive C Compiler Terminal */}
          <div className="animate-fade-up animate-delay-200 lg:col-span-6">
            <InteractiveCodeTerminal />
          </div>
        </div>
      </section>

      {/* Systematic 3D Tilt Pillars */}
      <section
        ref={highlightsReveal.ref}
        className={`reveal mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 ${
          highlightsReveal.visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Tilt3DCard
            className="rounded-2xl border border-[#1F2737] bg-[#11151E] p-6"
            glowColor="rgba(59, 130, 246, 0.16)"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#3B82F6]">
              01 // Academic Core
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#F3F4F6]">
              CSBS @ TKIET Warananagar
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              Computer Science &amp; Business Systems — a TCS-designed
              curriculum uniting systems engineering with business logic.
            </p>
          </Tilt3DCard>

          <Tilt3DCard
            className="rounded-2xl border border-[#1F2737] bg-[#11151E] p-6"
            glowColor="rgba(16, 185, 129, 0.16)"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
              <Terminal className="h-5 w-5" />
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#10B981]">
              02 // Technical Club
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#F3F4F6]">
              CodeByte Technical Member
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              Selected technical member of TKIET&apos;s coding club, building
              C language fluency, GitHub workflows, and peer solutions.
            </p>
          </Tilt3DCard>

          <Tilt3DCard
            className="rounded-2xl border border-[#1F2737] bg-[#11151E] p-6"
            glowColor="rgba(245, 158, 11, 0.16)"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]">
              <Music className="h-5 w-5" />
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
              03 // Innovation &amp; Arts
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#F3F4F6]">
              IEDC &amp; Shastriya Sangit
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              Completed 3 Praveshika classical music exams alongside IEDC
              events: Illuminate by IIT Bombay and Diwali Challenge 2026.
            </p>
          </Tilt3DCard>
        </div>
      </section>

      {/* Interactive Veena & Fluid Soundwave Section */}
      <section
        ref={veenaReveal.ref}
        className={`reveal mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 ${
          veenaReveal.visible ? 'reveal-visible' : ''
        }`}
      >
        <InteractiveVeena />
      </section>

      {/* 3D Interactive Skills Matrix Preview */}
      <section
        ref={stackReveal.ref}
        className={`reveal mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 ${
          stackReveal.visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#10B981]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>// Technical &amp; AI Ecosystem</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
              Interactive 3D Stack &amp; AI Platforms
            </h2>
          </div>
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#10B981] transition-transform hover:translate-x-0.5"
          >
            <span>cd /skills</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
          {SKILLS.map((skill) => {
            const Logo = skill.Logo;
            return (
              <Tilt3DCard
                key={skill.id}
                maxTilt={11}
                glowColor={`${skill.accentHex}33`}
                className="group rounded-xl border border-[#1F2737] bg-[#11151E] p-4 transition-colors duration-250 hover:border-[#334155]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2737] bg-[#090B10] p-1.5 transition-transform duration-250 group-hover:scale-110">
                    <Logo className="h-7 w-7" />
                  </div>
                  <span className="font-mono text-[10px] text-[#64748B] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {skill.category.toUpperCase()}
                  </span>
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-bold text-[#F3F4F6]">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">{skill.role}</p>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>

      {/* Systematic Milestones Strip */}
      <section
        ref={achievementsReveal.ref}
        className={`reveal mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8 ${
          achievementsReveal.visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="rounded-2xl border border-[#1F2737] bg-[#11151E] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1F2737] pb-6 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                <Layers className="h-3.5 w-3.5" />
                <span>// Verified Milestones</span>
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-[#F3F4F6]">
                Campus Leadership &amp; Certifications
              </h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 rounded-lg border border-[#10B981]/40 bg-[#10B981]/15 px-4 py-2.5 font-mono text-xs font-semibold text-[#10B981] transition-colors hover:bg-[#10B981] hover:text-[#04140E]"
            >
              <Code2 className="h-4 w-4" />
              <span>Inspect All 4 Certificates</span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#1F2737] bg-[#090B10] p-5 transition-all duration-200 hover:border-[#10B981]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-[#1F2737] bg-[#11151E] px-2.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-[#F3F4F6]">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-[#94A3B8]">
                  {item.organization}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
