import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, AlertCircle, Check } from 'lucide-react';
import { PipelineDiagram } from './PipelineDiagram';
import { ProjectIllustration } from '../illustrations/ProjectIllustration';

export function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const modal = (
    <AnimatePresence>
      {project && (
        <motion.div
          key="journal-modal-bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/55 p-4 sm:p-6 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="paper-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-paper p-6 sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              className="sticky top-0 float-right inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-ivory text-ink transition hover:bg-mustard/50"
              aria-label="Close project notes"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-14">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta">
                Case Study {project.index} · {project.category}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-ink"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-hand text-2xl text-brown">{project.fullName}</p>
              <p className="mt-4 text-base text-charcoal leading-relaxed">{project.description}</p>
            </div>

            <div className="mt-6">
              <ProjectIllustration id={project.id} />
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border-[1.75px] border-ink/80 bg-ivory p-5">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-terracotta">
                  The Problem
                </h4>
                <p className="mt-2 text-sm text-charcoal leading-relaxed">{project.problem}</p>
              </div>
              <div className="rounded-2xl border-[1.75px] border-ink/80 bg-sage/15 p-5">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-ink">
                  My Approach
                </h4>
                <p className="mt-2 text-sm text-charcoal leading-relaxed">{project.approach}</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border-[1.75px] border-ink/80 bg-linen/70 p-5">
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-brown">
                How It Flows
              </h4>
              <PipelineDiagram steps={project.pipeline} />
            </div>

            <div className="mt-6">
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-brown">
                Key Capabilities
              </h4>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-ink bg-sage/50 text-ink">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.algorithms && (
              <div className="mt-6">
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-brown">
                  9 Benchmarked Algorithms
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.algorithms.map((alg) => (
                    <span
                      key={alg}
                      className="rounded-lg border-[1.5px] border-ink/70 bg-ivory px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      {alg}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.experimentalResults && (
              <div className="mt-7 rounded-2xl border-2 border-ink bg-mustard/20 p-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
                    Documented Experimental Results
                  </h4>
                  <span className="font-hand text-xl text-brown">customer churn benchmark</span>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {project.experimentalResults.ensembles.map((ens) => (
                    <div key={ens.name} className="rounded-xl border-[1.75px] border-ink bg-paper p-4">
                      <h5 className="font-serif text-lg font-semibold text-ink mb-3">{ens.name}</h5>
                      <div className="space-y-2.5">
                        {ens.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="flex justify-between font-mono text-xs mb-1">
                              <span className="text-charcoal">{m.label}</span>
                              <span className="font-semibold text-ink">{m.value.toFixed(2)}%</span>
                            </div>
                            <div className="h-2.5 w-full rounded-full border border-ink bg-ivory overflow-hidden">
                              <div
                                className="h-full bg-terracotta"
                                style={{ width: `${m.value}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] font-mono text-charcoal">
                  {project.experimentalResults.disclaimer}
                </p>
              </div>
            )}

            {project.note && (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border-[1.5px] border-dashed border-brown bg-mustard/15 p-3.5 text-xs text-charcoal">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                <span>{project.note}</span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-dashed border-ink/30 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-ink/25 bg-linen px-2.5 py-1 font-mono text-[11px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {project.links?.github ? (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-4 py-2 font-mono text-xs text-paper transition hover:bg-terracotta"
                  >
                    <Github className="h-3.5 w-3.5" />
                    {project.links?.githubBackend ? 'Frontend Repo' : 'GitHub Repo'}
                  </a>
                ) : (
                  !project.links?.demo && (
                    <span className="font-mono text-[11px] text-muted">
                      Repo editable in src/data/projects.js
                    </span>
                  )
                )}
                {project.links?.githubBackend && (
                  <a
                    href={project.links.githubBackend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-sage/35 px-4 py-2 font-mono text-xs font-semibold text-ink transition hover:bg-sage/60"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Backend Repo (EC2)
                  </a>
                )}
                {project.links?.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 font-mono text-xs font-semibold text-ink transition hover:bg-mustard/50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Site
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modal, document.body);
}
