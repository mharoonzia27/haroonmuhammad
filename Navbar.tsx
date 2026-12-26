import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ThemeMode } from '../types/portfolio';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
  onDownloadCv: () => void;
  onNavigateHome: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  activeSection,
  onDownloadCv,
  onNavigateHome,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled ? 'nav-glass py-3' : 'bg-transparent py-4'
      }`}
    >
      <div className="section-shell flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);
            onNavigateHome();
          }}
          className="group inline-flex items-center gap-2.5 focus-visible:outline-none"
          aria-label={`${siteConfig.brand.name} — Home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-navy-card font-display text-sm font-extrabold tracking-tight text-ink-main shadow-glow transition group-hover:scale-105">
            <span className="text-gradient">{siteConfig.brand.initials}</span>
          </span>
          <span className="hidden font-display text-base font-bold tracking-tight text-ink-main sm:inline">
            {siteConfig.brand.name}
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {siteConfig.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-brand-cyan'
                    : 'text-ink-secondary hover:text-ink-main'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-subtle bg-navy-card/80 text-ink-secondary transition hover:border-line-strong hover:text-brand-cyan"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden items-center gap-2 rounded-xl border border-line-strong bg-navy-card/80 px-4 py-2 text-sm font-semibold text-ink-main transition hover:bg-navy-elevated hover:text-brand-cyan sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.cv.label}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-subtle bg-navy-card/80 text-ink-main transition hover:border-line-strong lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="nav-glass border-t border-line-subtle lg:hidden"
        >
          <nav
            className="section-shell flex flex-col gap-1 py-4"
            aria-label="Mobile navigation"
          >
            {siteConfig.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-navy-card text-brand-cyan'
                      : 'text-ink-secondary hover:bg-navy-card/70 hover:text-ink-main'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDownloadCv();
              }}
              className="btn-primary mt-2 w-full sm:hidden"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.cv.label}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
