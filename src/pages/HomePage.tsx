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

export const HomePage: React.FC = () => {
  const highlightsReveal = useReveal();
  const stackReveal = useReveal();
  const achievementsReveal = useReveal();

  return (
    <div className="bg-arch-grid">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8D4CC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#141413] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            <span className="font-mono">{PERSONAL_INFO.competition}</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="animate-fade-up animate-delay-100 text-4xl font-extrabold tracking-tight text-[#141413] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Engineering Logic.{' '}
              <span className="font-serif font-normal italic text-[#1D4ED8]">
                AI Velocity.
              </span>{' '}
              Classical Discipline.
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-6 max-w-2xl text-base leading-relaxed text-[#5A5A56] sm:text-lg">
              I am{' '}
              <strong className="font-semibold text-[#141413]">
                {PERSONAL_INFO.fullName}
              </strong>
              , pursuing{' '}
              <strong className="font-semibold text-[#141413]">
                B.Tech in Computer Science &amp; Business Systems (CSBS)
              </strong>{' '}
              at TKIET Warananagar. As a{' '}
              <strong className="font-semibold text-[#141413]">
                CodeByte Technical Member
              </strong>
              , I combine C programming fundamentals, modern AI-assisted
              development workflows, and three Praveshika levels of Shastriya
              Sangit.
            </p>

            <div className="animate-fade-up animate-delay-300 mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-xl bg-[#141413] px-5 py-3 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                <FileText className="h-4 w-4" />
                <span>View Interactive Resume</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/achievements"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D8D4CC] bg-white px-5 py-3 text-sm font-semibold text-[#141413] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141413]"
              >
                <Award className="h-4 w-4 text-[#B45309]" />
                <span>Certificates &amp; Milestones</span>
              </Link>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E2DC] bg-[#F4F2EC] px-4 py-3 text-sm font-medium text-[#141413] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141413] hover:bg-white"
              >
                <GitHubLogo className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Profile Summary Card */}
          <div className="animate-fade-up animate-delay-200 lg:col-span-4">
            <div className="rounded-2xl border border-[#E5E2DC] bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#1D4ED8]/40 hover:shadow-md">
              <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5A5A56]">
                    Candidate Profile
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-[#141413]">
                    {PERSONAL_INFO.shortName}
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#141413] font-mono text-sm font-bold text-[#FAF9F6]">
                  {PERSONAL_INFO.initials}
                </div>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-xs text-[#5A5A56]">Institute</dt>
                  <dd className="text-right font-semibold text-[#141413]">
                    TKIET, Warananagar
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-xs text-[#5A5A56]">Program</dt>
                  <dd className="text-right font-semibold text-[#141413]">
                    B.Tech CSBS (TCS-Aligned)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-xs text-[#5A5A56]">Club Role</dt>
                  <dd className="text-right font-semibold text-[#1D4ED8]">
                    CodeByte Technical Member
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-xs text-[#5A5A56]">IEDC</dt>
                  <dd className="text-right font-medium text-[#141413]">
                    Illuminate &bull; Diwali Challenge
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-xs text-[#5A5A56]">Classical</dt>
                  <dd className="text-right font-medium text-[#B45309]">
                    Praveshika (3 Exams)
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-[#E5E2DC] pt-4">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4F2EC] py-2.5 text-xs font-semibold text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FAF9F6]"
                >
                  <span>Direct Contact &amp; Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Highlights Section */}
      <section
        ref={highlightsReveal.ref}
        className={`reveal mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 ${
          highlightsReveal.visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="group rounded-2xl border border-[#E5E2DC] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/50 hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#141413]">
              CSBS @ TKIET Warananagar
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A5A56]">
              Pursuing Computer Science &amp; Business Systems — a curriculum
              crafted with TCS to bridge core engineering with business logic.
            </p>
          </div>

          <div className="group rounded-2xl border border-[#E5E2DC] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/50 hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F2EC] text-[#141413]">
              <Terminal className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#141413]">
              CodeByte Technical Member
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A5A56]">
              Selected technical member of TKIET&apos;s coding club, actively
              sharpening C programming, GitHub workflows, and peer problem
              solving.
            </p>
          </div>

          <div className="group rounded-2xl border border-[#E5E2DC] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B45309]/50 hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
              <Music className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#141413]">
              Shastriya Sangit &amp; IEDC
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A5A56]">
              Completed 3 Praveshika classical music exams alongside IEDC
              events: Illuminate by IIT Bombay and Diwali Challenge 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Skills & AI Ecosystem Preview */}
      <section
        ref={stackReveal.ref}
        className={`reveal mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 ${
          stackReveal.visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Technical &amp; AI Ecosystem</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
              Tools, Languages &amp; AI Platforms
            </h2>
          </div>
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] transition-transform hover:translate-x-0.5"
          >
            <span>Explore full skills matrix</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
          {SKILLS.map((skill) => {
            const Logo = skill.Logo;
            return (
              <div
                key={skill.id}
                className="group relative flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-white p-4 transition-all duration-250 hover:-translate-y-1 hover:border-[#141413] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FAF9F6] p-1.5 transition-transform duration-250 group-hover:scale-110">
                    <Logo className="h-7 w-7" />
                  </div>
                  <span className="font-mono text-[10px] text-[#5A5A56] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {skill.category.toUpperCase()}
                  </span>
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-bold text-[#141413]">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5A5A56]">{skill.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Achievements Strip */}
      <section
        ref={achievementsReveal.ref}
        className={`reveal mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8 ${
          achievementsReveal.visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="rounded-2xl border border-[#E5E2DC] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                <Layers className="h-3.5 w-3.5" />
                <span>Verified Milestones</span>
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-[#141413]">
                Campus Leadership &amp; Certifications
              </h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#1D4ED8]"
            >
              <Code2 className="h-4 w-4" />
              <span>View All 4 Certificates</span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-5 transition-all duration-200 hover:border-[#1D4ED8]/40 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-[#E5E2DC] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#5A5A56]">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-[#141413]">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-[#5A5A56]">
                  {item.organization}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5A56]">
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
