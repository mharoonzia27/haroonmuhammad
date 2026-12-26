import { useState } from 'react';
import { Award, Calendar, ExternalLink, Eye, GraduationCap, Image as ImageIcon } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { CredentialItem } from '../types/portfolio';
import { Modal } from './ui/Modal';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function Education() {
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="education" className="section-spacing relative">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Education & Certifications"
            title="Academic Credentials & Continuous Learning"
            description="Verified degrees and certifications with editable institution, date, and certificate image placeholders so you can upload official copies anytime."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.credentials.map((item, idx) => {
            const hasImage = Boolean(item.imagePath) && !failedImages[item.id];
            const isDegree = item.category === 'Degree';

            return (
              <Reveal key={item.id} delayMs={idx * 60}>
                <article className="glass-card glass-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  {/* Certificate Image Preview / Placeholder */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line-subtle bg-navy-primary/60">
                    {hasImage ? (
                      <img
                        src={item.imagePath}
                        alt={`${item.title} certificate`}
                        loading="lazy"
                        onError={() => markImageFailed(item.id)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center px-5 text-center">
                        <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-navy-card">
                          <ImageIcon className="h-5 w-5 text-brand-cyan/90" aria-hidden="true" />
                        </div>
                        <p className="text-xs font-semibold text-ink-main">
                          Certificate Image Placeholder
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-ink-muted">
                          {item.suggestedFile.replace('public/', '')}
                        </p>
                      </div>
                    )}

                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${
                        isDegree
                          ? 'border-brand-cyan/40 bg-navy-primary/80 text-brand-cyan'
                          : 'border-brand-blue/40 bg-navy-primary/80 text-ink-main'
                      }`}
                    >
                      {isDegree ? (
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                      )}
                      {item.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-ink-main">{item.title}</h3>
                    <p className="mt-1.5 text-xs font-medium text-brand-cyan">
                      {item.institution}
                    </p>

                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.date}</span>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-line-subtle pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedCredential(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan transition hover:underline"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Preview Details</span>
                      </button>

                      {item.verifyUrl && (
                        <a
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition hover:text-ink-main"
                        >
                          <span>Verify</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Credential Lightbox / Detail Modal */}
      <Modal
        isOpen={Boolean(selectedCredential)}
        onClose={() => setSelectedCredential(null)}
        title={selectedCredential?.title ?? ''}
        subtitle={
          selectedCredential
            ? `${selectedCredential.category} · ${selectedCredential.institution}`
            : undefined
        }
      >
        {selectedCredential && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-xl border border-line-subtle bg-navy-primary/65">
              {selectedCredential.imagePath && !failedImages[selectedCredential.id] ? (
                <img
                  src={selectedCredential.imagePath}
                  alt={`${selectedCredential.title} certificate preview`}
                  className="max-h-[420px] w-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                  <ImageIcon className="mb-3 h-10 w-10 text-brand-cyan" aria-hidden="true" />
                  <p className="text-sm font-semibold text-ink-main">
                    No Certificate Image Added Yet
                  </p>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-secondary">
                    Place your official image at{' '}
                    <code className="rounded bg-navy-card px-1.5 py-0.5 font-mono text-brand-cyan">
                      {selectedCredential.suggestedFile}
                    </code>{' '}
                    and set <code className="font-mono text-brand-cyan">imagePath</code> in{' '}
                    <code className="font-mono text-brand-cyan">src/data/siteConfig.ts</code>.
                  </p>
                </div>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line-subtle bg-navy-card/70 p-3.5">
                <p className="text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                  Date / Completion
                </p>
                <p className="mt-1 text-sm font-semibold text-ink-main">
                  {selectedCredential.date}
                </p>
              </div>
              <div className="rounded-xl border border-line-subtle bg-navy-card/70 p-3.5">
                <p className="text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                  Credential Reference
                </p>
                <p className="mt-1 text-sm font-semibold text-ink-main">
                  {selectedCredential.credentialId}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-ink-secondary">
              {selectedCredential.description}
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
}
