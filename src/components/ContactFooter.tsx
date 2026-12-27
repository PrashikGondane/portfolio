import { useState, type FormEvent } from 'react';
import { portfolioData } from '../data/portfolio';
import { Magnetic, MaskedReveal } from './motion/MotionPrimitives';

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
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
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
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer
      id="contact"
      className="border-t border-[rgba(242,240,235,0.08)] pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <MaskedReveal>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D96B27]">
            04 // Contact
          </span>
        </MaskedReveal>

        <MaskedReveal delay={0.06} className="mt-4">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] text-[#F2F0EB] sm:text-5xl lg:text-6xl">
            Let&apos;s build something reliable.
          </h2>
        </MaskedReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Direct Details */}
          <div className="lg:col-span-5">
            <dl className="divide-y divide-[rgba(242,240,235,0.08)] border-y border-[rgba(242,240,235,0.08)]">
              <div className="py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#67645C]">
                  Email
                </dt>
                <dd className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all text-base font-medium text-[#F2F0EB] transition-colors hover:text-[#D96B27]"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82] transition-colors hover:text-[#D96B27] cursor-pointer"
                  >
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                </dd>
              </div>

              <div className="py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#67645C]">
                  Phone
                </dt>
                <dd className="mt-2">
                  <a
                    href={profile.phoneHref}
                    className="text-base font-medium text-[#F2F0EB] transition-colors hover:text-[#D96B27]"
                  >
                    {profile.phone}
                  </a>
                </dd>
              </div>

              <div className="py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#67645C]">
                  Location
                </dt>
                <dd className="mt-2 text-base font-medium text-[#8E8B82]">
                  Nagpur, IN
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Magnetic strength={0.22}>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-[#F2F0EB] transition-colors hover:text-[#D96B27]"
                >
                  GitHub ↗
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-[#F2F0EB] transition-colors hover:text-[#D96B27]"
                >
                  LinkedIn ↗
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-[#D96B27] transition-opacity hover:opacity-80"
                >
                  Resume ↗
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right: Clean Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-[rgba(242,240,235,0.08)] bg-[#161614] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="mt-2 w-full border border-[rgba(242,240,235,0.08)] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EB] placeholder:text-[#67645C] focus:border-[#D96B27] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
                  >
                    Email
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
                    className="mt-2 w-full border border-[rgba(242,240,235,0.08)] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EB] placeholder:text-[#67645C] focus:border-[#D96B27] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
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
                  placeholder="Generative AI Role / Project"
                  className="mt-2 w-full border border-[rgba(242,240,235,0.08)] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EB] placeholder:text-[#67645C] focus:border-[#D96B27] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8B82]"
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
                  className="mt-2 w-full resize-none border border-[rgba(242,240,235,0.08)] bg-[#0D0D0D] px-3.5 py-3 text-sm text-[#F2F0EB] placeholder:text-[#67645C] focus:border-[#D96B27] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Magnetic strength={0.18}>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#D96B27] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0D0D] transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <span>Compose Email</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </Magnetic>

                {submitted && (
                  <span className="font-mono text-xs text-[#8E8B82]">
                    Opening email client…
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[rgba(242,240,235,0.08)] pt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-[#67645C] sm:flex-row sm:items-center">
          <div>
            {profile.name} · {profile.title}
          </div>
          <div>
            Nagpur, IN · &copy; {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  );
}
