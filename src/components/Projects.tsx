import { useMemo, useState } from 'react';
import { portfolioData, type ProjectCategory } from '../data/portfolio';
import { Magnetic, MaskedReveal, Tilt3D } from './motion/MotionPrimitives';

const categories: ProjectCategory[] = [
  'All',
  'AI / Agents',
  'RAG',
  'Full-Stack / Web',
  'ML / Data',
];

export function Projects() {
  const { projects, pipelineDemos, profile } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activePipelineId, setActivePipelineId] = useState(
    pipelineDemos[0].id
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: projects.length,
      'AI / Agents': 0,
      RAG: 0,
      'Full-Stack / Web': 0,
      'ML / Data': 0,
    };
    for (const project of projects) {
      counts[project.category] += 1;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  const activePipeline =
    pipelineDemos.find((p) => p.id === activePipelineId) ?? pipelineDemos[0];

  return (
    <section
      id="work"
      className="border-t border-[rgba(242,240,235,0.08)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <MaskedReveal>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D96B27]">
                01 // Selected Work
              </span>
            </MaskedReveal>
            <MaskedReveal delay={0.06} className="mt-3">
              <h2 className="font-display text-3xl font-semibold text-[#F2F0EB] sm:text-4xl">
                Projects &amp; Engineering Systems
              </h2>
            </MaskedReveal>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-lg text-sm leading-relaxed text-[#8E8B82] sm:text-base">
              Production AI pipelines, FastAPI backends, and open-source
              repositories from{' '}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="border-b border-[rgba(242,240,235,0.22)] text-[#F2F0EB] transition-colors hover:border-[#D96B27] hover:text-[#D96B27]"
              >
                github.com/{profile.githubHandle}
              </a>
              .
            </p>
          </div>
        </div>

        {/* Interactive 3D System Architecture Preview */}
        <div className="mt-12">
          <Tilt3D maxTilt={2.5}>
            <div className="border border-[rgba(242,240,235,0.08)] bg-[#161614] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[rgba(242,240,235,0.08)] pb-5 sm:flex-row sm:items-center">
                <div style={{ transform: 'translateZ(14px)' }}>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E8B82]">
                    System Architecture Breakdown
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F2F0EB]">
                    {activePipeline.title}
                  </h3>
                </div>

                <div
                  role="tablist"
                  aria-label="Select architecture pipeline"
                  className="flex flex-wrap gap-4"
                >
                  {pipelineDemos.map((demo) => {
                    const active = demo.id === activePipeline.id;
                    return (
                      <button
                        key={demo.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActivePipelineId(demo.id)}
                        className={`border-b pb-1 font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                          active
                            ? 'border-[#D96B27] text-[#F2F0EB]'
                            : 'border-transparent text-[#8E8B82] hover:text-[#F2F0EB]'
                        }`}
                      >
                        {demo.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#8E8B82]">
                {activePipeline.summary}
              </p>

              <div
                className="mt-6 grid gap-px bg-[rgba(242,240,235,0.08)] sm:grid-cols-2 lg:grid-cols-4"
                style={{ transform: 'translateZ(18px)' }}
              >
                {activePipeline.nodes.map((node) => (
                  <div key={node.step} className="bg-[#0D0D0D] p-4 sm:p-5">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                      <span className="text-[#D96B27]">{node.step}</span>
                      <span className="text-[#67645C]">{node.status}</span>
                    </div>
                    <div className="mt-3 font-display text-sm font-semibold text-[#F2F0EB]">
                      {node.name}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8E8B82]">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between font-mono text-xs text-[#67645C]">
                <span>repo: {activePipeline.repoName}</span>
                <Magnetic strength={0.2}>
                  <a
                    href={activePipeline.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="uppercase tracking-[0.12em] text-[#F2F0EB] transition-colors hover:text-[#D96B27]"
                  >
                    Inspect Source ↗
                  </a>
                </Magnetic>
              </div>
            </div>
          </Tilt3D>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-14 flex flex-wrap gap-x-7 gap-y-3 border-b border-[rgba(242,240,235,0.08)] pb-4"
        >
          {categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-baseline gap-2 border-b pb-1 font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  active
                    ? 'border-[#D96B27] text-[#F2F0EB]'
                    : 'border-transparent text-[#8E8B82] hover:text-[#F2F0EB]'
                }`}
              >
                <span>{category}</span>
                <span className="text-[10px] text-[#67645C]">
                  ({String(categoryCounts[category]).padStart(2, '0')})
                </span>
              </button>
            );
          })}
        </div>

        {/* Vertical Editorial Index */}
        <div className="divide-y divide-[rgba(242,240,235,0.08)] border-b border-[rgba(242,240,235,0.08)]">
          {filteredProjects.map((project, index) => {
            const indexLabel = String(index + 1).padStart(2, '0');
            return (
              <Tilt3D key={project.id} maxTilt={2.8}>
                <article className="group grid gap-6 px-2 py-9 transition-colors duration-200 hover:bg-[#161614] sm:px-5 lg:grid-cols-12 lg:gap-8 lg:py-11">
                  {/* Left: Number, Meta, Title */}
                  <div
                    className="lg:col-span-4"
                    style={{ transform: 'translateZ(16px)' }}
                  >
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                      <span
                        className={
                          project.featured
                            ? 'text-[#D96B27]'
                            : 'text-[#8E8B82]'
                        }
                      >
                        {indexLabel}
                      </span>
                      <span className="text-[#67645C]">/</span>
                      <span className="text-[#8E8B82]">{project.category}</span>
                      <span className="text-[#67645C]">·</span>
                      <span className="text-[#67645C]">{project.updatedAt}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#F2F0EB] transition-colors group-hover:text-[#D96B27]">
                      {project.title}
                    </h3>

                    <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#67645C]">
                      {project.sourceLabel} · {project.language}
                    </div>
                  </div>

                  {/* Middle: Engineering Description & Highlights */}
                  <div className="lg:col-span-5">
                    <p className="text-sm leading-relaxed text-[#8E8B82] sm:text-[15px]">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#8E8B82]"
                        >
                          <span className="font-mono text-[#D96B27]">—</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Monospace Stack & Link */}
                  <div
                    className="flex flex-col justify-between gap-5 lg:col-span-3 lg:items-end lg:text-right"
                    style={{ transform: 'translateZ(14px)' }}
                  >
                    <div className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-[#8E8B82]">
                      {project.techStack.join(' · ')}
                    </div>

                    <Magnetic strength={0.2}>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border-b border-[rgba(242,240,235,0.18)] pb-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F2F0EB] transition-colors hover:border-[#D96B27] hover:text-[#D96B27]"
                      >
                        <span>Repository</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </Magnetic>
                  </div>
                </article>
              </Tilt3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
