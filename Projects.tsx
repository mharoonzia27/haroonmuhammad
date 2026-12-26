import { useMemo, useState } from 'react';
import { ExternalLink, Eye, FolderGit2, Github, Image as ImageIcon } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ProjectItem } from '../types/portfolio';
import { Modal } from './ui/Modal';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface ProjectsProps {
  onMissingLink: (label: string, fieldHint: string) => void;
}

const ALL_FILTER = 'All';

export function Projects({ onMissingLink }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>(ALL_FILTER);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const unique = Array.from(new Set(siteConfig.projects.map((p) => p.category)));
    return [ALL_FILTER, ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === ALL_FILTER) return siteConfig.projects;
    return siteConfig.projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="section-spacing relative bg-navy-secondary/50">
      <div className="section-shell">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Project Portfolio"
              title="Featured Project Showcase"
              description="Editable project slots prepared for your real GitHub repositories, live demos, and case studies. Replace these placeholders in src/data/siteConfig.ts."
            />

            <div
              className="mb-12 flex flex-wrap gap-2 md:mb-14"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {categories.map((category) => {
                const isSelected = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(category)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      isSelected
                        ? 'border-line-strong bg-gradient-to-r from-brand-blue/20 to-brand-cyan/20 text-brand-cyan'
                        : 'border-line-subtle bg-navy-card/70 text-ink-secondary hover:border-line-strong hover:text-ink-main'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const hasImage = Boolean(project.imagePath) && !failedImages[project.id];

            return (
              <Reveal key={project.id} delayMs={idx * 70}>
                <article className="glass-card glass-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  {/* Project Image / Placeholder */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line-subtle bg-navy-primary/65">
                    {hasImage ? (
                      <img
                        src={project.imagePath}
                        alt={project.title}
                        loading="lazy"
                        onError={() => markImageFailed(project.id)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-line-strong bg-navy-card">
                          <FolderGit2 className="h-6 w-6 text-brand-cyan/90" aria-hidden="true" />
                        </div>
                        <p className="text-xs font-semibold text-ink-main">
                          Project Image Placeholder
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-ink-muted">
                          {project.suggestedFile.replace('public/', '')}
                        </p>
                      </div>
                    )}

                    <span className="absolute top-3 left-3 rounded-full border border-line-strong bg-navy-primary/80 px-2.5 py-1 text-[11px] font-semibold text-brand-cyan backdrop-blur-sm">
                      {project.statusLabel}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-[11px] font-medium tracking-wider text-brand-blue uppercase">
                      {project.category}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-ink-main">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-line-subtle bg-navy-primary/50 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line-subtle pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan transition hover:underline"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Details</span>
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-line-subtle bg-navy-primary/60 px-2.5 py-1.5 text-xs font-medium text-ink-main transition hover:border-line-strong hover:text-brand-cyan"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Code</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onMissingLink(
                                `${project.title} — GitHub Link`,
                                'Add githubUrl inside projects[] in src/data/siteConfig.ts'
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-line-subtle bg-navy-primary/60 px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-line-strong hover:text-brand-cyan"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Code</span>
                          </button>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-line-subtle bg-navy-primary/60 px-2.5 py-1.5 text-xs font-medium text-ink-main transition hover:border-line-strong hover:text-brand-cyan"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Demo</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onMissingLink(
                                `${project.title} — Live Demo`,
                                'Add liveUrl inside projects[] in src/data/siteConfig.ts'
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-line-subtle bg-navy-primary/60 px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-line-strong hover:text-brand-cyan"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Demo</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ''}
        subtitle={
          selectedProject
            ? `${selectedProject.category} · ${selectedProject.statusLabel}`
            : undefined
        }
      >
        {selectedProject && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-xl border border-line-subtle bg-navy-primary/65">
              {selectedProject.imagePath && !failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.imagePath}
                  alt={selectedProject.title}
                  className="max-h-[360px] w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                  <ImageIcon className="mb-2.5 h-9 w-9 text-brand-cyan" aria-hidden="true" />
                  <p className="text-sm font-semibold text-ink-main">
                    Editable Project Preview
                  </p>
                  <p className="mt-1.5 max-w-md text-xs text-ink-secondary">
                    Add your screenshot at{' '}
                    <code className="rounded bg-navy-card px-1.5 py-0.5 font-mono text-brand-cyan">
                      {selectedProject.suggestedFile}
                    </code>{' '}
                    and update this entry in{' '}
                    <code className="font-mono text-brand-cyan">src/data/siteConfig.ts</code>.
                  </p>
                </div>
              )}
            </div>

            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {selectedProject.description}
            </p>

            <div>
              <h4 className="mb-2 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-line-subtle bg-navy-card px-3 py-1.5 font-mono text-xs text-ink-main"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
