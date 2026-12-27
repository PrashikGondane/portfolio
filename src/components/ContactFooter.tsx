import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function ContactFooter() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subjectText =
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name}`;
    const bodyText = `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`;
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoHref;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <section id="contact" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
              05 // Contact
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Let&apos;s build something intelligent.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Looking for a Generative AI Engineer to build autonomous agents, RAG applications, or FastAPI backends? Reach out directly via email, phone, or the form below.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Contact Details */}
            <div className="space-y-4 lg:col-span-5">
              {/* Email Card */}
              <div className="surface-glass rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-[var(--accent-cyan)]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                        Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="mt-1 block break-all text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--accent-emerald)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Card */}
              <div className="surface-glass rounded-2xl p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-[var(--accent-emerald)]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Phone
                    </div>
                    <a
                      href={profile.phoneHref}
                      className="mt-1 block text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="surface-glass rounded-2xl p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-[var(--accent-cyan)]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Location
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      {profile.location}, {profile.country}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social & Resume Row */}
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-glass surface-glass-hover inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-glass surface-glass-hover inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.resumeUrl}
                  download="PrashikGondane_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-glow)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-cyan)] transition-all hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="surface-glass rounded-2xl p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Recruiter / Hiring Manager"
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Generative AI Role / Project Collaboration"
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share details about your team, AI pipeline needs, or role..."
                    className="mt-2 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/15 transition-all hover:brightness-110 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Compose Email</span>
                  </button>

                  {submitted && (
                    <span className="font-mono text-xs text-[var(--accent-emerald)]">
                      Opening your email client...
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-medium text-[var(--text-secondary)]">
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>
              {profile.name} • {profile.title}
            </span>
          </div>

          <div className="font-mono">
            {profile.location} · &copy; {new Date().getFullYear()}
          </div>

          <div className="flex items-center gap-5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent-cyan)]"
            >
              GitHub
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent-cyan)]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-[var(--accent-cyan)]"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
