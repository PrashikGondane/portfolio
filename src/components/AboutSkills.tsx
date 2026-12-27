import { motion } from 'framer-motion';
import { Bot, Code2, Globe, Sparkles, GraduationCap, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function AboutSkills() {
  const { profile, skillCategories } = portfolioData;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* About Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="grid gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
              01 // Profile
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineering reliable AI from prototype to production.
            </h2>
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-[var(--text-secondary)]">
              <div className="surface-glass inline-flex items-center gap-2 rounded-lg px-3 py-2">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                <span>B.Tech IT • YCCE Nagpur</span>
              </div>
              <div className="surface-glass inline-flex items-center gap-2 rounded-lg px-3 py-2">
                <Globe className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                <span>{profile.languages.join(' · ')}</span>
              </div>
              <div className="surface-glass inline-flex items-center gap-2 rounded-lg px-3 py-2">
                <Heart className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                <span>{profile.hobbies.join(' · ')}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-glass rounded-2xl p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[var(--accent-emerald)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>SUMMARY</span>
              </div>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {profile.summary}
              </p>

              {/* Quick Metrics Strip */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-5">
                <div>
                  <div className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {profile.publicReposCount}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    Public GitHub Repos
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    2
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    Industry Internships
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    RAG + Agents
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    Core Focus
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skills Block */}
        <div id="skills" className="mt-20 scroll-mt-24">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
                02 // Technical Stack
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Skills &amp; Capabilities
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Focused on agentic orchestration, retrieval pipelines, API serving, and clean full-stack execution.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {skillCategories.map((category, idx) => {
              const isCyan = category.accent === 'cyan';
              const Icon = isCyan ? Bot : Code2;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="surface-glass surface-glass-hover rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isCyan
                          ? 'border-cyan-500/30 bg-cyan-500/10 text-[var(--accent-cyan)]'
                          : 'border-emerald-500/30 bg-emerald-500/10 text-[var(--accent-emerald)]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 px-3.5 py-2.5 transition-colors hover:border-[var(--border-strong)]"
                      >
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                        {skill.detail && (
                          <span className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                            {skill.detail}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
