import { Award, BrainCircuit, Clock, GraduationCap } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SummaryHighlight } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

function HighlightIcon({ icon }: { icon: SummaryHighlight['icon'] }) {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="h-5 w-5 text-brand-cyan" aria-hidden="true" />;
    case 'clock':
      return <Clock className="h-5 w-5 text-brand-blue" aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className="h-5 w-5 text-brand-cyan" aria-hidden="true" />;
    case 'award':
      return <Award className="h-5 w-5 text-brand-blue" aria-hidden="true" />;
  }
}

export function About() {
  return (
    <section id="about" className="section-spacing relative bg-navy-secondary/50">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Combining Educational Leadership with Data & AI"
            description={siteConfig.brand.positioning}
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Biography Column */}
          <Reveal className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
                {siteConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 grid gap-4 border-t border-line-subtle pt-7 sm:grid-cols-2">
                {siteConfig.about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-line-subtle bg-navy-primary/45 p-4 transition hover:border-line-strong"
                  >
                    <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-lg bg-navy-card">
                      <HighlightIcon icon={item.icon} />
                    </div>
                    <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-ink-main">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Professional Journey Column */}
          <Reveal delayMs={120} className="lg:col-span-5">
            <div className="glass-card h-full rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-ink-main">Professional Journey</h3>
              <p className="mt-1.5 text-sm text-ink-secondary">
                An overview of academic foundations, leadership, and technical direction.
              </p>

              <ol className="relative mt-7 space-y-7 border-l border-line-strong pl-6">
                {siteConfig.about.journey.map((step, index) => (
                  <li key={step.title} className="relative">
                    <span
                      className="absolute top-1 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-brand-cyan bg-navy-primary"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-brand-cyan">
                      0{index + 1} · {step.period}
                    </span>
                    <h4 className="mt-1 text-base font-bold text-ink-main">
                      {step.title}
                    </h4>
                    <p className="text-sm font-medium text-brand-blue">{step.subtitle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
