import { useState } from 'react';
import { ArrowRight, Mail, Sparkles, User } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SocialLink } from '../types/portfolio';
import { SocialIcon } from './ui/SocialIcon';

interface HeroProps {
  onSocialClick: (link: SocialLink) => void;
}

export function Hero({ onSocialClick }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const hasPortrait = Boolean(siteConfig.brand.profileImage) && !imageError;

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Background atmospheric glow + subtle grid */}
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-brand-blue/15 blur-[120px] animate-pulse-soft"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-10 h-[360px] w-[360px] rounded-full bg-brand-cyan/12 blur-[120px] animate-pulse-soft"
        aria-hidden="true"
      />

      <div className="section-shell relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-navy-card/75 px-4 py-1.5 text-xs font-medium text-brand-cyan backdrop-blur-sm sm:text-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.brand.tagline}</span>
          </div>

          <p className="font-mono text-sm font-medium tracking-wide text-brand-cyan sm:text-base">
            {siteConfig.brand.greeting}
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-ink-main sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {siteConfig.brand.name}
          </h1>

          <p className="mt-4 text-lg font-semibold text-gradient sm:text-xl lg:text-2xl">
            {siteConfig.brand.title}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {siteConfig.brand.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#about" className="btn-primary">
              <span>Explore My Profile</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <span className="mr-1 text-xs font-medium tracking-wider text-ink-muted uppercase">
              Connect
            </span>
            {siteConfig.socialLinks.map((link) => {
              const isConfigured = Boolean(link.url);
              if (isConfigured) {
                const href =
                  link.id === 'email' && !link.url.startsWith('mailto:')
                    ? `mailto:${link.url}`
                    : link.url;
                return (
                  <a
                    key={link.id}
                    href={href}
                    target={link.id === 'email' ? undefined : '_blank'}
                    rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={link.label}
                    title={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-subtle bg-navy-card/75 text-ink-secondary transition hover:-translate-y-0.5 hover:border-line-strong hover:text-brand-cyan"
                  >
                    <SocialIcon platform={link.id} />
                  </a>
                );
              }
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onSocialClick(link)}
                  aria-label={`${link.label} (editable link placeholder)`}
                  title={`${link.label} — click for setup note`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-subtle bg-navy-card/75 text-ink-secondary transition hover:-translate-y-0.5 hover:border-line-strong hover:text-brand-cyan"
                >
                  <SocialIcon platform={link.id} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column — Portrait Frame Placeholder */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[340px] sm:max-w-[390px]">
            {/* Outer decorative rings */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-brand-cyan/25"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -inset-8 hidden rounded-full border border-brand-blue/15 sm:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-brand-blue/30 via-brand-cyan/15 to-transparent blur-2xl"
              aria-hidden="true"
            />

            {/* Main Circular/Rounded Portrait Container */}
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line-strong bg-gradient-to-b from-navy-card via-navy-secondary to-navy-primary p-2 shadow-glow">
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-line-subtle bg-navy-secondary/85">
                {hasPortrait ? (
                  <img
                    src={siteConfig.brand.profileImage}
                    alt={siteConfig.brand.profileImageAlt}
                    loading="eager"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <div className="relative mb-5 flex h-28 w-28 items-center justify-center rounded-full border border-line-strong bg-gradient-to-br from-brand-blue/20 to-brand-cyan/10 shadow-glow-cyan">
                      <User className="h-12 w-12 text-brand-cyan/90" aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg font-bold text-ink-main">
                      Portrait Placeholder
                    </p>
                    <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-ink-secondary">
                      Replace with your professional photograph at{' '}
                      <code className="rounded bg-navy-card px-1.5 py-0.5 font-mono text-[11px] text-brand-cyan">
                        public/images/profile.jpg
                      </code>
                    </p>
                  </div>
                )}

                {/* Subtle corner technical reticle */}
                <span
                  className="pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 border-t-2 border-l-2 border-brand-cyan/50"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute right-3.5 bottom-3.5 h-5 w-5 border-r-2 border-b-2 border-brand-blue/60"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Subtle floating focus badges */}
            <div className="glass-card animate-float absolute -bottom-4 -left-4 hidden rounded-2xl border-line-strong px-4 py-2.5 sm:block">
              <p className="font-mono text-[11px] text-brand-cyan">Focus Pillars</p>
              <p className="text-xs font-semibold text-ink-main">Education · Data · AI</p>
            </div>
            <div
              className="glass-card animate-float absolute -top-3 -right-3 hidden rounded-2xl border-line-subtle px-3.5 py-2 sm:block"
              style={{ animationDelay: '1.8s' }}
            >
              <p className="text-xs font-semibold text-ink-main">6+ Years Teaching</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
