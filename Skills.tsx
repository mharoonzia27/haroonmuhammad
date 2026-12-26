import { BarChart3, BookOpen, BrainCircuit } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SkillCategory } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

function CategoryIcon({ icon }: { icon: SkillCategory['icon'] }) {
  switch (icon) {
    case 'bar-chart':
      return <BarChart3 className="h-6 w-6 text-brand-cyan" aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className="h-6 w-6 text-brand-cyan" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="h-6 w-6 text-brand-cyan" aria-hidden="true" />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="section-spacing relative">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Core Capabilities Across Analytics, AI & Education"
            description="A focused set of competencies across data analysis, modern artificial intelligence, and academic leadership — presented cleanly without arbitrary percentages."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {siteConfig.skillCategories.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 80}>
              <article className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6 sm:p-7">
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-gradient-to-br from-brand-blue/20 to-brand-cyan/10">
                    <CategoryIcon icon={category.icon} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-ink-main">
                      {category.title}
                    </h3>
                    <p className="text-xs text-ink-secondary">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-1 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-xl border border-line-subtle bg-navy-primary/55 px-3.5 py-2 text-sm font-medium text-ink-main transition hover:border-line-strong hover:text-brand-cyan"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="h-px w-full bg-gradient-to-r from-brand-blue/40 via-brand-cyan/30 to-transparent" />
                  <p className="mt-3 font-mono text-xs text-ink-muted">
                    {category.skills.length} listed skill areas
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
