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
    <div className="bg-arch-grid min-h-[80vh]">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="animate-fade-up max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            Get In Touch
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#141413] sm:text-4xl">
            Let&apos;s Connect &amp;{' '}
            <span className="font-serif font-normal italic text-[#1D4ED8]">
              Collaborate
            </span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5A5A56]">
            Open to technical collaborations, CodeByte coding initiatives, IEDC
            projects, and developer community events at TKIET Warananagar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            {/* Phone Card */}
            <div className="flex items-center justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 transition-all duration-200 hover:border-[#1D4ED8]/50">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5A5A56]">
                    Mobile Number
                  </p>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-base font-bold text-[#141413] hover:text-[#1D4ED8]"
                  >
                    {PERSONAL_INFO.phoneFormatted}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                className="rounded-lg border border-[#E5E2DC] p-2 text-[#5A5A56] transition-colors hover:bg-[#FAF9F6] hover:text-[#141413]"
                aria-label="Copy mobile number"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-[#15803D]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Email Card */}
            <div className="flex items-center justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 transition-all duration-200 hover:border-[#1D4ED8]/50">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5A5A56]">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="block truncate text-sm font-bold text-[#141413] hover:text-[#1D4ED8] sm:text-base"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                className="rounded-lg border border-[#E5E2DC] p-2 text-[#5A5A56] transition-colors hover:bg-[#FAF9F6] hover:text-[#141413]"
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-[#15803D]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141413] hover:shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F2EC] text-[#141413]">
                  <GitHubLogo className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5A5A56]">
                    GitHub Profile
                  </p>
                  <p className="text-base font-bold text-[#141413]">
                    @{PERSONAL_INFO.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#5A5A56]" />
            </a>

            {/* Campus Location Card */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#E5E2DC] bg-[#F4F2EC] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#B45309]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5A5A56]">
                  Campus
                </p>
                <p className="text-sm font-bold text-[#141413]">
                  {PERSONAL_INFO.college}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E5E2DC] bg-white p-6 shadow-xs sm:p-8"
            >
              <h2 className="text-xl font-bold text-[#141413]">
                Send a Direct Message
              </h2>
              <p className="mt-1 text-sm text-[#5A5A56]">
                Compose a message and launch your default mail client directly.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-[#5A5A56]"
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
                    className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#141413] outline-none transition-colors focus:border-[#1D4ED8] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-[#5A5A56]"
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
                    className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#141413] outline-none transition-colors focus:border-[#1D4ED8] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-medium text-[#5A5A56]"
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
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#141413] outline-none transition-colors focus:border-[#1D4ED8] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#141413] px-5 py-3 text-sm font-semibold text-[#FAF9F6] transition-all duration-200 hover:bg-[#1D4ED8]"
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
