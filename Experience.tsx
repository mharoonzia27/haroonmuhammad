import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="section-spacing relative bg-navy-secondary/50">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Professional Experience"
            title="Career Timeline Across Data, Leadership & Education"
            description="Roles grounded in verified background across technology, school administration, and classroom instruction. All dates are cleanly editable in one config file."
          />
        </Reveal>

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Timeline Spine */}
          <div
            className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-brand-cyan/70 via-brand-blue/45 to-transparent md:left-7"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {siteConfig.experience.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article className="relative pl-14 md:pl-20">
                  {/* Timeline Node */}
                  <div
                    className="absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-navy-card shadow-glow md:left-2"
                    aria-hidden="true"
                  >
                    <Briefcase className="h-4 w-4 text-brand-cyan" />
                  </div>

                  <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full border border-line-subtle bg-navy-primary/60 px-3 py-1 text-[11px] font-semibold tracking-wider text-brand-cyan uppercase">
                          {item.category}
                        </span>
                        <h3 className="mt-3 text-xl font-bold text-ink-main">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-base font-medium text-brand-blue">
                          {item.organization}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-xl border border-line-subtle bg-navy-primary/55 px-3 py-1.5 font-mono text-xs text-ink-secondary">
                        <Calendar className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                        <span>{item.dates}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((bullet, bulletIndex) => (
                        <li
                          key={bulletIndex}
                          className="flex items-start gap-2.5 text-sm text-ink-secondary"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan/90"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {item.isCurrentNote && (
                      <p className="mt-4 font-mono text-[11px] text-ink-muted">
                        Note: {item.isCurrentNote}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
