import { portfolioData } from '../data/portfolio';
import { MaskedReveal } from './motion/MotionPrimitives';

export function Timeline() {
  const { experience, education } = portfolioData;

  return (
    <section
      id="experience"
      className="border-t border-[rgba(242,240,235,0.08)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <MaskedReveal>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D96B27]">
                02 // Background
              </span>
            </MaskedReveal>
            <MaskedReveal delay={0.06} className="mt-3">
              <h2 className="font-display text-3xl font-semibold text-[#F2F0EB] sm:text-4xl">
                Experience &amp; Education
              </h2>
            </MaskedReveal>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8E8B82]">
              Full-stack software engineering internships paired with formal
              Information Technology training.
            </p>
          </div>

          {/* Right Content: Clean 1px Hairline Rows */}
          <div className="lg:col-span-8">
            <div className="border-b border-[rgba(242,240,235,0.08)] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#67645C]">
              Professional Experience
            </div>

            <div className="divide-y divide-[rgba(242,240,235,0.08)] border-b border-[rgba(242,240,235,0.08)]">
              {experience.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#F2F0EB]">
                      {item.period}
                    </div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#67645C]">
                      {item.type}
                    </div>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="font-display text-xl font-semibold text-[#F2F0EB]">
                      {item.role}
                    </h3>
                    <div className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-[#D96B27]">
                      {item.company}
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#8E8B82]"
                        >
                          <span className="font-mono text-[#67645C]">—</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#67645C]">
                      {item.stack.join(' · ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 border-b border-[rgba(242,240,235,0.08)] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#67645C]">
              Education
            </div>

            <div className="divide-y divide-[rgba(242,240,235,0.08)] border-b border-[rgba(242,240,235,0.08)]">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="grid gap-4 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#F2F0EB]">
                      {edu.period}
                    </div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#67645C]">
                      {edu.location}
                    </div>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="font-display text-lg font-semibold text-[#F2F0EB]">
                      {edu.degree}
                    </h3>
                    <div className="mt-1 text-sm text-[#8E8B82]">
                      {edu.institution}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
