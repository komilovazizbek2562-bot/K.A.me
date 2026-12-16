import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Github, Globe, Mail, Send, Sparkles } from 'lucide-react';
import { CONTACT_CHANNELS } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function renderChannelIcon(iconKey: 'mail' | 'github' | 'send' | 'globe') {
  switch (iconKey) {
    case 'mail':
      return <Mail className="h-4 w-4 text-blue-400" />;
    case 'github':
      return <Github className="h-4 w-4 text-blue-400" />;
    case 'send':
      return <Send className="h-4 w-4 text-violet-400" />;
    case 'globe':
    default:
      return <Globe className="h-4 w-4 text-cyan-400" />;
  }
}

/**
 * Contact section with transparent contact placeholders and a fully validated interactive form.
 */
export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: 'Creative Web Project',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please share a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleCopyPlaceholder = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 sm:py-32 lg:py-36">
      <div className="hairline-gradient mx-auto mb-20 max-w-6xl opacity-60" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Headline & Contact Placeholders */}
          <div className="lg:col-span-5">
            <div className="contact-reveal mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              <span className="font-mono-tech text-[11px] tracking-[0.2em] text-violet-200 uppercase">
                05 // Contact
              </span>
            </div>

            <h2 className="contact-reveal font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
              Have an Idea? Let&apos;s Build Something Great.
            </h2>

            <p className="contact-reveal mt-5 text-base leading-relaxed text-white/65">
              Always open to discussing creative web experiences, learning collaborations, and
              inspiring technology projects. Below are contact placeholders ready to be linked
              with verified handles.
            </p>

            {/* Contact Placeholders */}
            <div className="contact-reveal mt-8 space-y-3">
              {CONTACT_CHANNELS.map((channel) => {
                const isCopied = copiedId === channel.id;
                return (
                  <div
                    key={channel.id}
                    className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors duration-300 hover:border-blue-400/35"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                        {renderChannelIcon(channel.iconKey)}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white">
                            {channel.label}
                          </span>
                          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono-tech text-[9px] text-white/50 uppercase">
                            Placeholder
                          </span>
                        </div>
                        <p className="truncate font-mono-tech text-xs text-white/75">
                          {channel.placeholderValue}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyPlaceholder(channel.id, channel.placeholderValue)}
                      aria-label={`Copy ${channel.label} placeholder`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[10px] text-white/70 transition-colors hover:border-blue-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Validated Interactive Form */}
          <div className="contact-reveal lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-9">
              {submitted ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 shadow-[0_0_40px_rgba(52,211,153,0.2)]">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                    Message Validated &amp; Prepared
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                    Thank you, <span className="text-white font-medium">{form.name}</span>. Your
                    message regarding <span className="text-blue-300">{form.topic}</span> passed
                    client-side validation. Connect a backend or form endpoint to deliver live
                    submissions.
                  </p>
                  <div className="mt-8">
                    <MagneticButton
                      variant="secondary"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          email: '',
                          topic: 'Creative Web Project',
                          message: '',
                        });
                        setErrors({});
                      }}
                    >
                      Send Another Message
                    </MagneticButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono-tech text-xs tracking-[0.18em] text-white/60 uppercase">
                      Start a Conversation
                    </span>
                    <span className="font-mono-tech text-[10px] text-blue-400 uppercase">
                      Validated Form
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium text-white/80"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Alex Morgan"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="w-full rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder-white/30 transition-colors focus:border-blue-400/60 focus:bg-white/[0.05] focus:outline-none"
                      />
                      {errors.name ? (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium text-white/80"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="w-full rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder-white/30 transition-colors focus:border-blue-400/60 focus:bg-white/[0.05] focus:outline-none"
                      />
                      {errors.email ? (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-2 block text-xs font-medium text-white/80"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                      className="w-full rounded-2xl border border-white/12 bg-[#0a0d16] px-4 py-3.5 text-sm text-white transition-colors focus:border-blue-400/60 focus:outline-none"
                    >
                      <option value="Creative Web Project">Creative Web Project</option>
                      <option value="Learning Collaboration">Learning Collaboration</option>
                      <option value="UI/UX & 3D Experiment">UI/UX &amp; 3D Experiment</option>
                      <option value="General Hello">General Hello</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-medium text-white/80"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about your idea, concept, or question..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full resize-none rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder-white/30 transition-colors focus:border-blue-400/60 focus:bg-white/[0.05] focus:outline-none"
                    />
                    {errors.message ? (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      variant="primary"
                      className="w-full justify-center py-4"
                      cursorLabel="SEND"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

