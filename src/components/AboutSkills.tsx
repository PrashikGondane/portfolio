import { portfolioData } from '../data/portfolio';
import { MaskedReveal } from './motion/MotionPrimitives';

export function AboutSkills() {
  const { profile, skillCategories } = portfolioData;

  return (
    <section
      id="about"
      className="border-t border-[rgba(242,240,235,0.08)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Metadata Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <MaskedReveal>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D96B27]">
                03 // About &amp; Stack
              </span>
            </MaskedReveal>
            <MaskedReveal delay={0.06} className="mt-3">
              <h2 className="font-display text-3xl font-semibold text-[#F2F0EB] sm:text-4xl">
                Practice &amp; Capabilities
              </h2>
            </MaskedReveal>

            <dl className="mt-8 divide-y divide-[rgba(242,240,235,0.08)] border-y border-[rgba(242,240,235,0.08)] text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#67645C]">
                  Degree
                </dt>
                <dd className="text-right text-[#F2F0EB]">
                  B.Tech IT · YCCE Nagpur
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#67645C]">
                  Open Source
                </dt>
                <dd className="text-right text-[#F2F0EB]">
                  {profile.publicReposCount} Public Repos
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#67645C]">
                  Languages
                </dt>
                <dd className="text-right text-[#8E8B82]">
                  {profile.languages.join(' · ')}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#67645C]">
                  Interests
                </dt>
                <dd className="text-right text-[#8E8B82]">
                  {profile.hobbies.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Content: Summary & Clean Typographic Stack */}
          <div className="lg:col-span-8">
            <p className="text-lg leading-relaxed text-[#F2F0EB] sm:text-xl sm:leading-relaxed">
              {profile.summary}
            </p>

            <div className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-10">
              {skillCategories.map((category) => (
                <div key={category.id}>
                  <div className="border-b border-[rgba(242,240,235,0.18)] pb-3">
                    <h3 className="font-display text-lg font-semibold text-[#F2F0EB]">
                      {category.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#67645C]">
                      {category.subtitle}
                    </p>
                  </div>

                  <ul className="divide-y divide-[rgba(242,240,235,0.08)]">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-baseline justify-between gap-4 py-3.5"
                      >
                        <span className="text-sm font-medium text-[#F2F0EB]">
                          {skill.name}
                        </span>
                        {skill.detail && (
                          <span className="text-right font-mono text-[11px] text-[#8E8B82]">
                            {skill.detail}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
