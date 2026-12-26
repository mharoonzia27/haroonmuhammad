import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 480);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-navy-card/90 text-brand-cyan shadow-glow backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-navy-elevated sm:right-7 sm:bottom-7"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
