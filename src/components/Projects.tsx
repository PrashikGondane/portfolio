import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  FolderGit2,
  Github,
  Layers,
  Star,
  Sparkles,
} from 'lucide-react';
import { portfolioData, type ProjectCategory } from '../data/portfolio';

const categories: ProjectCategory[] = [
  'All',
  'AI / Agents',
  'RAG',
  'Full-Stack / Web',
  'ML / Data',
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const { projects, profile } = portfolioData;

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: projects.length,
      'AI / Agents': 0,
      RAG: 0,
      'Full-Stack / Web': 0,
      'ML / Data': 0,
    };
    for (const p of projects) {
      counts[p.category] += 1;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
              03 // Selected Builds
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Featured Projects &amp; GitHub Repos
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Combining flagship Generative AI systems from my resume with live open-source repositories pulled directly from{' '}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-[var(--accent-cyan)] hover:underline"
              >
                github.com/{profile.githubHandle}
              </a>
              .
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'border-[var(--border-strong)] bg-[var(--accent-glow)] text-[var(--accent-cyan)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? 'bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className={`surface-glass surface-glass-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  project.featured ? 'ring-1 ring-cyan-500/25' : ''
                }`}
              >
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {project.featured ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                          <Sparkles className="h-3 w-3" />
                          Featured
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                          <FolderGit2 className="h-3 w-3" />
                          Repo
                        </span>
                      )}
                      <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent-emerald)]">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--text-muted)]">
                      <span>{project.updatedAt}</span>
                      {project.stars > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3 text-amber-400" />
                          {project.stars}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  {/* Architecture / Key Highlights */}
                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Links */}
                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      <Layers className="h-3.5 w-3.5" />
                      {project.language}
                    </span>

                    <div className="flex items-center gap-2.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-glow)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-cyan)] transition-all hover:brightness-110"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Archive CTA */}
        <div className="mt-10 flex justify-center">
          <a
            href={`${profile.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="surface-glass surface-glass-hover inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
          >
            <Github className="h-4 w-4 text-[var(--accent-cyan)]" />
            <span>Explore all {profile.publicReposCount} repositories on GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
