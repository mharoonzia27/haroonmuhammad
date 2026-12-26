import { ArrowLeft, Compass } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface NotFoundProps {
  onGoHome: () => void;
}

export function NotFound({ onGoHome }: NotFoundProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16">
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-brand-blue/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="glass-card relative z-10 w-full max-w-lg rounded-3xl border-line-strong p-8 text-center sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-line-strong bg-navy-card shadow-glow">
          <Compass className="h-7 w-7 text-brand-cyan" aria-hidden="true" />
        </div>
        <p className="font-display text-6xl font-extrabold text-gradient sm:text-7xl">
          404
        </p>
        <h1 className="mt-3 text-2xl font-bold text-ink-main">Page Not Found</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          The route you requested could not be found on {siteConfig.brand.name}&apos;s portfolio.
          Let&apos;s take you back to the main profile.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="btn-primary mt-8"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
