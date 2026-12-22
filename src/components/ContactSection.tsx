import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { INQUIRY_TYPES, OWNER_PROFILE } from '../data/portfolioData';
import {
  buildMailtoUrl,
  validateContactForm,
  type ContactFormInput,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  preselectedType?: string;
}

interface SubmissionStatus {
  kind: 'idle' | 'submitting' | 'delivered' | 'draft-ready' | 'error';
  message: string;
  mailtoUrl?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedType,
}) => {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    company: '',
    projectType: INQUIRY_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [status, setStatus] = useState<SubmissionStatus>({
    kind: 'idle',
    message: '',
  });
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (preselectedType && INQUIRY_TYPES.includes(preselectedType)) {
      setForm((prev) => ({ ...prev, projectType: preselectedType }));
    }
  }, [preselectedType]);

  const handleCopy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    setErrors(validation.errors);
    if (!validation.isValid) {
      setStatus({
        kind: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    const mailtoUrl = buildMailtoUrl(OWNER_PROFILE.email, form);
    setStatus({ kind: 'submitting', message: 'Sending your inquiry…' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        setStatus({
          kind: 'error',
          message:
            data?.error ||
            'Could not submit your inquiry right now. Please use the direct email link below.',
          mailtoUrl,
        });
        return;
      }

      if (data?.delivered) {
        setStatus({
          kind: 'delivered',
          message:
            'Thank you! Your inquiry was delivered directly to Riya Meshram.',
        });
        setForm({
          name: '',
          email: '',
          company: '',
          projectType: INQUIRY_TYPES[0],
          message: '',
        });
      } else {
        setStatus({
          kind: 'draft-ready',
          message:
            data?.message ||
            'Your inquiry has been validated and saved on the server. Because direct email delivery is not yet configured in environment settings, click below to open your pre-filled email draft.',
          mailtoUrl,
        });
      }
    } catch {
      setStatus({
        kind: 'draft-ready',
        message:
          'Direct server email delivery is unavailable in this environment. Use the button below to open your pre-filled email draft to Riya.',
        mailtoUrl,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#0C0C0C] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle crimson ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 25% 75%, rgba(255,59,29,0.14) 0%, rgba(8,8,8,0) 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs sm:text-sm tracking-[0.26em] text-[#FF3B1D] font-semibold mb-2">
            Get In Touch
          </p>
          <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.92] text-white uppercase text-balance">
            Let&apos;s Create Something Amazing
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B5B5B5]">
            Have a project, collaboration or creative opportunity in mind? Reach out directly
            or send a structured inquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Verified Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="divide-y divide-white/10 border-y border-white/10">
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#B5B5B5]">Name</p>
                  <p className="text-base font-semibold text-white">
                    {OWNER_PROFILE.fullName}
                  </p>
                </div>
                <p className="text-xs text-[#B5B5B5]">{OWNER_PROFILE.location}</p>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#B5B5B5]">Email</p>
                  <a
                    href={`mailto:${OWNER_PROFILE.email}`}
                    className="text-base font-semibold text-white hover:text-[#FF3B1D] transition-colors truncate block"
                  >
                    {OWNER_PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(OWNER_PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center w-10 h-10 border border-white/15 bg-[#151515] text-[#B5B5B5] hover:text-white hover:border-[#FF3B1D] transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-[#FF3B1D]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#B5B5B5]">Phone</p>
                  <a
                    href={OWNER_PROFILE.phoneHref}
                    className="text-base font-semibold text-white hover:text-[#FF3B1D] transition-colors tabular-nums"
                  >
                    {OWNER_PROFILE.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(OWNER_PROFILE.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center justify-center w-10 h-10 border border-white/15 bg-[#151515] text-[#B5B5B5] hover:text-white hover:border-[#FF3B1D] transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-4 h-4 text-[#FF3B1D]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="py-4">
                <p className="text-xs text-[#B5B5B5]">Instagram</p>
                <a
                  href={OWNER_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-semibold text-white hover:text-[#FF3B1D] transition-colors"
                >
                  {OWNER_PROFILE.instagramHandle}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${OWNER_PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Email Me
              </a>
              <a
                href={OWNER_PROFILE.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white border border-white/20 hover:border-[#FF3B1D] bg-[#151515] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Me
              </a>
              <a
                href={OWNER_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white border border-white/20 hover:border-[#FF3B1D] bg-[#151515] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href={OWNER_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white border border-white/20 hover:border-[#FF3B1D] bg-[#151515] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                Instagram
              </a>
            </div>
          </div>

          {/* Functional Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 p-6 sm:p-8 bg-[#151515] border border-white/10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#B5B5B5] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-4 py-3 text-sm text-white bg-[#080808] border border-white/15 focus:border-[#FF3B1D] focus:outline-none placeholder:text-white/30"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#FF6B52]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#B5B5B5] mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-4 py-3 text-sm text-white bg-[#080808] border border-white/15 focus:border-[#FF3B1D] focus:outline-none placeholder:text-white/30"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#FF6B52]">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-xs font-medium text-[#B5B5B5] mb-2"
                >
                  Company / Brand
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={form.company}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, company: e.target.value }))
                  }
                  placeholder="Optional"
                  className="w-full px-4 py-3 text-sm text-white bg-[#080808] border border-white/15 focus:border-[#FF3B1D] focus:outline-none placeholder:text-white/30"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-medium text-[#B5B5B5] mb-2"
                >
                  Project Type
                </label>
                <select
                  id="contact-type"
                  value={form.projectType}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, projectType: e.target.value }))
                  }
                  className="w-full px-4 py-3 text-sm text-white bg-[#080808] border border-white/15 focus:border-[#FF3B1D] focus:outline-none"
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#080808] text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#B5B5B5] mb-2"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about your project, timeline, or opportunity…"
                aria-invalid={Boolean(errors.message)}
                className="w-full px-4 py-3 text-sm text-white bg-[#080808] border border-white/15 focus:border-[#FF3B1D] focus:outline-none placeholder:text-white/30 resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-[#FF6B52]">{errors.message}</p>
              )}
            </div>

            {status.kind !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className={`p-4 border text-sm leading-relaxed ${
                  status.kind === 'error'
                    ? 'border-[#FF3B1D]/60 bg-[#FF3B1D]/10 text-[#FFB4A8]'
                    : status.kind === 'delivered'
                    ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200'
                    : 'border-[#F59E0B]/50 bg-[#F59E0B]/10 text-[#FDE68A]'
                }`}
              >
                <p>{status.message}</p>
                {status.mailtoUrl && (
                  <a
                    href={status.mailtoUrl}
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open Pre-Filled Email Draft
                  </a>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#B5B5B5]">
                Validates &amp; submits via server endpoint with email draft fallback to{' '}
                {OWNER_PROFILE.email}.
              </p>
              <button
                type="submit"
                disabled={status.kind === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#FF3B1D] hover:bg-[#E50914] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {status.kind === 'submitting' ? 'Sending…' : 'Send Inquiry'}
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
