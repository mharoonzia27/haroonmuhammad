import {
  BrainCircuit,
  Compass,
  Database,
  Laptop,
  Microscope,
  Presentation,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { InterestItem } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

function InterestIcon({ icon }: { icon: InterestItem['icon'] }) {
  switch (icon) {
    case 'brain':
      return <BrainCircuit className="h-5 w-5 text-brand-cyan" aria-hidden="true" />;
    case 'database':
      return <Database className="h-5 w-5 text-brand-cyan" aria-hidden="true" />;
    case 'laptop':
      return <Laptop className="h-5 w-5 text-brand-cyan" aria-hidden="true" />;
    case 'microscope':
      return <Microscope className="h-5 w-5 text-brand-cyan" aria-hidden="true" />;
    case 'presentation':
      return <Presentation className="h-5 w-5 text-brand-cyan" aria-hidden="true" />;
    case 'compass':
      return <Compass className="h-5 w-5 text-brand-cyan" aria-hidden="true" />;
  }
}

export function Interests() {
  return (
    <section id="interests" className="section-spacing relative">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Professional Interests"
            title="Areas Driving Curiosity & Research"
            description="Key domains where education, analytical rigor, and emerging technology intersect."
            align="center"
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.interests.map((interest, idx) => (
            <Reveal key={interest.id} delayMs={idx * 60}>
              <article className="glass-card glass-card-hover h-full rounded-2xl p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-gradient-to-br from-brand-blue/20 to-brand-cyan/10">
                  <InterestIcon icon={interest.icon} />
                </div>
                <h3 className="text-lg font-bold text-ink-main">{interest.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {interest.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
