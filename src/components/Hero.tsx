import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Cpu,
  GitBranch,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Hero() {
  const { profile, pipelineDemos } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [activePipelineId, setActivePipelineId] = useState(pipelineDemos[0].id);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [profile.rotatingRoles.length]);

  const activePipeline =
    pipelineDemos.find((p) => p.id === activePipelineId) ?? pipelineDemos[0];

  return (
    <section id="top" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Status Telemetry Pill */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-emerald)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
              </span>
              <span>{profile.availability}</span>
              <span className="text-[var(--text-muted)]">•</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                <MapPin className="h-3 w-3 text-[var(--accent-cyan)]" />
                {profile.location}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            {/* Dynamic Role Line */}
            <div className="mt-3 flex min-h-[2.25rem] items-center gap-2 font-mono text-base font-medium sm:text-lg">
              <span className="text-[var(--accent-emerald)]">&gt;</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.rotatingRoles[roleIndex]}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="text-[var(--accent-cyan)]"
                >
                  {profile.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.headline}{' '}
              <span className="text-[var(--text-primary)]">
                Building with Python, LangGraph, LangChain, FastAPI, and n8n
              </span>{' '}
              — turning LLM prototypes into structured, observable production pipelines.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/15 transition-all hover:brightness-110"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Connect:
              </span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Prashik"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Agentic Workflow Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="surface-glass relative overflow-hidden rounded-2xl p-5 sm:p-6">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[var(--accent-cyan)]" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                    Pipeline Architecture
                  </span>
                </div>
                <div className="flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5">
                  {pipelineDemos.map((demo) => (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => setActivePipelineId(demo.id)}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                        activePipelineId === demo.id
                          ? 'bg-[var(--accent-glow)] text-[var(--accent-cyan)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {demo.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Pipeline Header */}
              <div className="mt-4">
                <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {activePipeline.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {activePipeline.summary}
                </p>
              </div>

              {/* Execution Graph Nodes */}
              <div className="mt-5 space-y-2.5">
                {activePipeline.nodes.map((node, index) => (
                  <div
                    key={node.step}
                    className="relative flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-3 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-glow)] font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                      {node.step}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          {node.name}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-emerald)]">
                          {index === activePipeline.nodes.length - 1 && (
                            <CheckCircle2 className="h-2.5 w-2.5" />
                          )}
                          {node.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">
                        {node.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer link */}
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <GitBranch className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                  {activePipeline.repoName}
                </span>
                <a
                  href={activePipeline.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent-cyan)] hover:underline"
                >
                  <span>Inspect Repo</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
