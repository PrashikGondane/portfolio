import { lazy, Suspense, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Magnetic, MaskedReveal } from './motion/MotionPrimitives';

const HeroSculpture = lazy(() => import('./HeroSculpture'));

export function Hero() {
  const { profile } = portfolioData;
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-7">
            <MaskedReveal immediate delay={0.02}>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8E8B82]">
                {profile.location} · Generative AI Engineer
              </p>
            </MaskedReveal>

            <MaskedReveal immediate delay={0.08} className="mt-5">
              <h1 className="font-display text-4xl font-semibold leading-[1.06] text-[#F2F0EB] sm:text-5xl lg:text-[3.5rem]">
                {profile.name}{' '}
                <span className="text-[#D96B27]" aria-hidden="true">
                  —
                </span>{' '}
                Generative AI Engineer building autonomous agents &amp; RAG
                systems.
              </h1>
            </MaskedReveal>

            <MaskedReveal immediate delay={0.16} className="mt-6">
              <p className="max-w-xl text-base leading-relaxed text-[#8E8B82] sm:text-lg">
                Working with Python, LangGraph, LangChain, FastAPI, and n8n to
                turn LLM prototypes into structured, observable backend
                pipelines.
              </p>
            </MaskedReveal>

            <MaskedReveal immediate delay={0.24} className="mt-9">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <Magnetic strength={0.24}>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 border-b border-[#D96B27] pb-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F2F0EB] transition-colors hover:text-[#D96B27]"
                  >
                    <span>Selected Work</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 font-mono text-xs uppercase tracking-[0.12em] text-[#8E8B82] transition-colors hover:border-[rgba(242,240,235,0.22)] hover:text-[#F2F0EB]"
                  >
                    <span>GitHub</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 font-mono text-xs uppercase tracking-[0.12em] text-[#8E8B82] transition-colors hover:border-[rgba(242,240,235,0.22)] hover:text-[#F2F0EB]"
                  >
                    <span>LinkedIn</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 font-mono text-xs uppercase tracking-[0.12em] text-[#8E8B82] transition-colors hover:border-[rgba(242,240,235,0.22)] hover:text-[#F2F0EB]"
                  >
                    <span>Email</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>
              </div>
            </MaskedReveal>
          </div>

          {/* Right Column: Tactile 3D Centerpiece */}
          <div className="lg:col-span-5">
            <motion.div
              style={reduced ? undefined : { y: sculptureY }}
              className="border border-[rgba(242,240,235,0.08)] bg-[#161614]"
            >
              <Suspense
                fallback={
                  <div className="flex h-[320px] items-center justify-center sm:h-[380px] lg:h-[430px]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#67645C]">
                      Initializing topology…
                    </span>
                  </div>
                }
              >
                <HeroSculpture />
              </Suspense>

              <div className="flex items-center justify-between border-t border-[rgba(242,240,235,0.08)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#67645C]">
                <span>Fig. 01 — Agent Topology</span>
                <span>Interactive 3D</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
