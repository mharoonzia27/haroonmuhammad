import { useCallback, useEffect, useMemo, useState } from 'react';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Interests } from './components/Interests';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Toast, ToastMessage } from './components/ui/Toast';
import { siteConfig } from './data/siteConfig';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { SocialLink } from './types/portfolio';

function isValidHomePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const sectionIds = useMemo(() => siteConfig.navItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const showToast = useCallback((text: string, tone: 'info' | 'success' = 'info') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const handleNavigateHome = useCallback(() => {
    if (!isValidHomePath(pathname)) {
      window.history.pushState({}, '', '/');
      setPathname('/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const handleDownloadCv = useCallback(() => {
    if (!siteConfig.cv.isAvailable) {
      showToast(
        'CV placeholder active. Place your PDF at public/cv/muhammad-haroon-cv.pdf and set cv.isAvailable = true in src/data/siteConfig.ts.',
        'info'
      );
      return;
    }

    const link = document.createElement('a');
    link.href = siteConfig.cv.filePath;
    link.download = siteConfig.cv.downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading CV...', 'success');
  }, [showToast]);

  const handleSocialClick = useCallback(
    (link: SocialLink) => {
      if (!link.url) {
        showToast(
          `${link.label} link is not set yet. Add your real ${link.label} URL (${link.placeholder}) in src/data/siteConfig.ts.`,
          'info'
        );
      }
    },
    [showToast]
  );

  const handleMissingProjectLink = useCallback(
    (label: string, fieldHint: string) => {
      showToast(`${label} is currently a placeholder. ${fieldHint}.`, 'info');
    },
    [showToast]
  );

  if (!isValidHomePath(pathname)) {
    return (
      <>
        <NotFound onGoHome={handleNavigateHome} />
        <Toast toast={toast} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-navy-primary text-ink-main">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-brand-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onDownloadCv={handleDownloadCv}
        onNavigateHome={handleNavigateHome}
      />

      <main>
        <Hero onSocialClick={handleSocialClick} />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects onMissingLink={handleMissingProjectLink} />
        <Interests />
        <Contact onSocialClick={handleSocialClick} onNotify={showToast} />
      </main>

      <Footer onSocialClick={handleSocialClick} />
      <BackToTop />
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
