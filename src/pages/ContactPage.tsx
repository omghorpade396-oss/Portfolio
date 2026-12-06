import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubLogo } from '../components/BrandLogos';
import { Tilt3DCard } from '../components/Tilt3DCard';

export const ContactPage: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-code-grid min-h-[80vh]">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="animate-fade-up max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#10B981]">
            // Get In Touch
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F3F4F6] sm:text-4xl">
            Let&apos;s Connect &amp;{' '}
            <span className="font-serif font-normal italic text-[#10B981]">
              Collaborate
            </span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
            Open to technical collaborations, CodeByte coding initiatives, IEDC
            projects, and developer community events at TKIET Warananagar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact 3D Cards */}
          <div className="space-y-4 lg:col-span-5">
            <Tilt3DCard
              maxTilt={6}
              className="flex items-center justify-between rounded-2xl border border-[#1F2737] bg-[#11151E] p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                    Mobile Number
                  </p>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-base font-bold text-[#F3F4F6] hover:text-[#10B981]"
                  >
                    {PERSONAL_INFO.phoneFormatted}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                className="rounded-lg border border-[#1F2737] bg-[#090B10] p-2 text-[#94A3B8] transition-colors hover:border-[#10B981] hover:text-white"
                aria-label="Copy mobile number"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-[#10B981]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </Tilt3DCard>

            <Tilt3DCard
              maxTilt={6}
              className="flex items-center justify-between rounded-2xl border border-[#1F2737] bg-[#11151E] p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="block truncate text-sm font-bold text-[#F3F4F6] hover:text-[#10B981] sm:text-base"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                className="rounded-lg border border-[#1F2737] bg-[#090B10] p-2 text-[#94A3B8] transition-colors hover:border-[#10B981] hover:text-white"
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-[#10B981]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </Tilt3DCard>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#1F2737] bg-[#11151E] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1F2737] bg-[#090B10] text-[#F3F4F6]">
                  <GitHubLogo className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                    GitHub Profile
                  </p>
                  <p className="text-base font-bold text-[#F3F4F6]">
                    @{PERSONAL_INFO.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" />
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-[#1F2737] bg-[#0D1119] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                  Campus
                </p>
                <p className="text-sm font-bold text-[#F3F4F6]">
                  {PERSONAL_INFO.college}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#1F2737] bg-[#11151E] p-6 shadow-xl sm:p-8"
            >
              <h2 className="text-xl font-bold text-[#F3F4F6]">
                Send a Direct Message
              </h2>
              <p className="mt-1 text-sm text-[#94A3B8]">
                Compose a message and launch your default mail client directly.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-[#94A3B8]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., GDG Judge / Recruiter"
                    className="mt-1.5 w-full rounded-xl border border-[#1F2737] bg-[#090B10] px-4 py-2.5 text-sm text-[#F3F4F6] placeholder-[#475569] outline-none transition-colors focus:border-[#10B981]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-[#94A3B8]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#1F2737] bg-[#090B10] px-4 py-2.5 text-sm text-[#F3F4F6] placeholder-[#475569] outline-none transition-colors focus:border-[#10B981]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-medium text-[#94A3B8]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#1F2737] bg-[#090B10] px-4 py-2.5 text-sm text-[#F3F4F6] placeholder-[#475569] outline-none transition-colors focus:border-[#10B981]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-bold text-[#04140E] transition-all duration-200 hover:bg-[#34D399]"
                >
                  <Send className="h-4 w-4" />
                  <span>Open in Email Client</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
