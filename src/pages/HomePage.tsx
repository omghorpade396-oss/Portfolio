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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] shadow-2xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#2563EB]" />
            <span className="font-mono">{PERSONAL_INFO.competition}</span>
          </div>
          <span className="font-mono text-xs text-[#64748B]">
            // status: active_builder &bull; tkiet_warana
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <h1 className="animate-fade-up animate-delay-100 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:leading-[1.08]">
              Engineering Logic.{' '}
              <span className="font-serif font-normal italic text-[#2563EB]">
                AI Velocity.
              </span>{' '}
              <span className="text-[#D97706]">Classical</span> Discipline.
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-5 text-base leading-relaxed text-[#475569]">
              I am{' '}
              <strong className="font-semibold text-[#0F172A]">
                {PERSONAL_INFO.fullName}
              </strong>
              , pursuing{' '}
              <strong className="font-semibold text-[#0F172A]">
                B.Tech in CSBS
              </strong>{' '}
              at TKIET Warananagar. As a{' '}
              <strong className="font-semibold text-[#2563EB]">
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#2563EB]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Interactive Resume</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/achievements"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706] hover:text-[#B45309]"
                >
                  <Award className="h-4 w-4 text-[#D97706]" />
                  <span>Certificates</span>
                </Link>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 font-mono text-xs font-medium text-[#475569] transition-all duration-200 hover:border-[#0F172A] hover:bg-white hover:text-[#0F172A]"
                >
                  <GitHubLogo className="h-4 w-4 text-[#0F172A]" />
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
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
            glowColor="rgba(37, 99, 235, 0.1)"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
              01 // Academic Core
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#0F172A]">
              CSBS @ TKIET Warananagar
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Computer Science &amp; Business Systems — a TCS-designed
              curriculum uniting systems engineering with business logic.
            </p>
          </Tilt3DCard>

          <Tilt3DCard
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
            glowColor="rgba(5, 150, 105, 0.1)"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
              <Terminal className="h-5 w-5" />
            </div>
            <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
              02 // Technical Club
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#0F172A]">
              CodeByte Technical Member
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Selected technical member of TKIET&apos;s coding club, building
              C language fluency, GitHub workflows, and peer solutions.
            </p>
          </Tilt3DCard>

          <Tilt3DCard
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
            glowColor="rgba(217, 119, 6, 0.1)"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
              <Music className="h-5 w-5" />
            </div>
            <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B45309]">
              03 // Innovation &amp; Arts
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#0F172A]">
              IEDC &amp; Shastriya Sangit
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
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
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>// Technical &amp; AI Ecosystem</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Interactive 3D Stack &amp; AI Platforms
            </h2>
          </div>
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563EB] transition-transform hover:translate-x-0.5"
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
                glowColor={`${skill.accentHex}24`}
                className="group rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs transition-colors duration-250 hover:border-[#94A3B8]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 transition-transform duration-250 group-hover:scale-110">
                    <Logo className="h-7 w-7" />
                  </div>
                  <span className="font-mono text-[10px] text-[#64748B] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {skill.category.toUpperCase()}
                  </span>
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#64748B]">{skill.role}</p>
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
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                <Layers className="h-3.5 w-3.5" />
                <span>// Verified Milestones</span>
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-[#0F172A]">
                Campus Leadership &amp; Certifications
              </h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              <Code2 className="h-4 w-4" />
              <span>Inspect All 4 Certificates</span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-all duration-200 hover:border-[#2563EB]/40 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#475569]">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-[#64748B]">
                  {item.organization}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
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
