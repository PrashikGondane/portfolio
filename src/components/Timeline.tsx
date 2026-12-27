import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Timeline() {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
            04 // Background
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Experience &amp; Education
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Full-stack software engineering internships paired with formal Information Technology training.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-[var(--accent-cyan)]">
                <Briefcase className="h-4 w-4" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Professional Experience
              </h3>
            </div>

            <div className="relative space-y-6 border-l border-[var(--border-subtle)] pl-6 sm:pl-8">
              {experience.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-cyan)] bg-[var(--bg-primary)] sm:-left-[39px]" />

                  <div className="surface-glass surface-glass-hover rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                          {item.role}
                        </h4>
                        <p className="mt-0.5 text-sm font-medium text-[var(--accent-cyan)]">
                          {item.company}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                        <Calendar className="h-3 w-3 text-[var(--accent-cyan)]" />
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-emerald)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-[var(--accent-emerald)]">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Education
              </h3>
            </div>

            <div className="relative space-y-6 border-l border-[var(--border-subtle)] pl-6 sm:pl-8">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative"
                >
                  <span className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-emerald)] bg-[var(--bg-primary)] sm:-left-[39px]" />

                  <div className="surface-glass surface-glass-hover rounded-2xl p-5 sm:p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      <Calendar className="h-3 w-3 text-[var(--accent-emerald)]" />
                      {edu.period}
                    </span>

                    <h4 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {edu.institution}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                      {edu.location}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
