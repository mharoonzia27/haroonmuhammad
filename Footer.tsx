import { siteConfig } from '../data/siteConfig';
import { SocialLink } from '../types/portfolio';
import { SocialIcon } from './ui/SocialIcon';

interface FooterProps {
  onSocialClick: (link: SocialLink) => void;
}

export function Footer({ onSocialClick }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-subtle bg-navy-primary py-12">
      <div className="section-shell">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5"
              aria-label={`${siteConfig.brand.name} — Back to top`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-navy-card font-display text-sm font-extrabold">
                <span className="text-gradient">{siteConfig.brand.initials}</span>
              </span>
              <span className="font-display text-base font-bold text-ink-main">
                {siteConfig.brand.name}
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              {siteConfig.footer.note}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="mb-3 text-xs font-semibold tracking-wider text-ink-muted uppercase">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-ink-secondary transition hover:text-brand-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-3 text-xs font-semibold tracking-wider text-ink-muted uppercase">
              Connect
            </p>
            <div className="flex items-center gap-2.5">
              {siteConfig.socialLinks.map((link) => {
                if (link.url) {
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
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-navy-card text-ink-secondary transition hover:border-line-strong hover:text-brand-cyan"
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
                    aria-label={`${link.label} (editable placeholder)`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-navy-card text-ink-secondary transition hover:border-line-strong hover:text-brand-cyan"
                  >
                    <SocialIcon platform={link.id} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>Data Analyst · Educator · AI &amp; Data Science Enthusiast</p>
        </div>
      </div>
    </footer>
  );
}
