import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../../data/projects';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectIllustration } from '../illustrations/ProjectIllustration';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playPageFlip, playHoverTick } from '../../utils/sfx';

const ProjectDetailModal = lazy(() =>
  import('../ui/ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal }))
);

export function Projects() {
  const reduced = useReducedMotion();
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward (flip right->left), -1 = back
  const [modalProject, setModalProject] = useState(null);

  const project = projects[pageIdx];

  const goTo = (nextIdx) => {
    const clamped = (nextIdx + projects.length) % projects.length;
    if (clamped === pageIdx) return;
    setDirection(clamped > pageIdx ? 1 : -1);
    setPageIdx(clamped);
    playPageFlip();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (modalProject) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goTo(pageIdx + 1);
      if (e.key === 'ArrowLeft') goTo(pageIdx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const flipVariants = {
    enter: (dir) =>
      reduced
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateY: dir > 0 ? 52 : -52,
            scale: 0.97,
          },
    center: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
    },
    exit: (dir) =>
      reduced
        ? { opacity: 0 }
        : {
            opacity: 0,
            rotateY: dir > 0 ? -52 : 52,
            scale: 0.97,
          },
  };

  return (
    <section id="projects" className="relative bg-ivory">
      <div className="chapter-shell">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <SectionHeading
            title="Things I've built."
            note="flip through the pages →"
            underlineColor="#A65E4F"
          />

          {/* Top page controls */}
          <div className="flex items-center gap-3 sm:mb-10">
            <button
              type="button"
              onClick={() => goTo(pageIdx - 1)}
              aria-label="Previous project page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-ink-sm transition hover:-translate-y-0.5 hover:bg-mustard/50"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[78px] text-center font-mono text-xs font-semibold text-ink">
              Page {pageIdx + 1} / {projects.length}
            </span>
            <button
              type="button"
              onClick={() => goTo(pageIdx + 1)}
              aria-label="Next project page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-ink-sm transition hover:-translate-y-0.5 hover:bg-mustard/50"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clickable notebook index tabs (swipeable horizontal row on mobile, wrapped on desktop) */}
        <div className="mb-4 flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
          {projects.map((p, idx) => {
            const active = idx === pageIdx;
            return (
              <button
                key={p.id}
                type="button"
                onMouseEnter={playHoverTick}
                onClick={() => goTo(idx)}
                className={`shrink-0 rounded-t-xl border-2 px-3.5 sm:px-4 py-2 font-serif text-xs sm:text-sm font-semibold transition ${
                  active
                    ? 'border-ink bg-paper text-ink shadow-[2px_2px_0_rgb(var(--c-shadow))] -translate-y-0.5'
                    : 'border-ink/30 bg-linen/80 text-charcoal hover:border-ink hover:bg-paper/80'
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] text-terracotta">{p.index}</span>
                {p.title}
              </button>
            );
          })}
        </div>

        {/* === PHYSICAL OPEN NOTEBOOK === */}
        <div
          className="relative mx-auto w-full rounded-[24px] border-[3px] border-ink bg-brown/25 p-2 sm:p-4 shadow-ink-lg"
          style={{ perspective: '1800px' }}
        >
          {/* Decorative stacked page edges underneath */}
          <div
            className="pointer-events-none absolute -bottom-2 inset-x-4 h-3 rounded-b-xl border-x-2 border-b-2 border-ink bg-linen"
            aria-hidden="true"
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={project.id}
              custom={direction}
              variants={flipVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduced ? 0.1 : 0.44, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: direction > 0 ? 'left center' : 'right center' }}
              className="relative grid grid-cols-1 lg:grid-cols-2 rounded-[18px] border-2 border-ink bg-paper overflow-hidden"
            >
              {/* LEFT PAGE — Sketch / Architecture Plate */}
              <div className="relative p-4 sm:p-8 lg:p-9 lg:pr-12 flex flex-col justify-between bg-paper border-b-2 lg:border-b-0 lg:border-r-2 border-ink/25">
                <div className="flex items-center justify-between mb-4 font-mono text-[11px] text-muted">
                  <span>#{project.index} · {project.category}</span>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setModalProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setModalProject(project);
                    }
                  }}
                  className="my-auto cursor-pointer transition-transform hover:scale-[1.015]"
                >
                  <ProjectIllustration id={project.id} />
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-ink/25 bg-ivory px-2.5 py-1 font-mono text-[11px] text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CENTER BINDING SPIRAL RINGS (desktop) */}
              <div
                className="pointer-events-none hidden lg:flex flex-col items-center justify-evenly absolute left-1/2 top-4 bottom-4 -translate-x-1/2 z-20"
                aria-hidden="true"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex items-center">
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-ink bg-ivory" />
                    <span className="-mx-1.5 h-1.5 w-6 rounded-full bg-ink/85" />
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-ink bg-ivory" />
                  </div>
                ))}
              </div>

              {/* RIGHT PAGE — Lined Notebook Story Sheet */}
              <div
                className="relative p-4 sm:p-8 lg:p-9 lg:pl-12 flex flex-col justify-between bg-ivory/75"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(var(--c-ink), 0.08) 35px, rgba(var(--c-ink), 0.08) 36px)',
                }}
              >
                <div>
                  <h3 className="font-serif text-4xl sm:text-5xl font-semibold text-ink leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-hand text-2xl sm:text-[1.75rem] text-terracotta leading-snug">
                    {project.fullName}
                  </p>

                  <p className="mt-5 text-base text-charcoal leading-relaxed">
                    {project.tagline}
                  </p>

                  {project.experimentalResults && (
                    <div className="mt-5 inline-flex flex-wrap gap-3 rounded-xl border-2 border-ink bg-mustard/30 px-4 py-2.5 font-mono text-xs text-ink shadow-[2px_2px_0_rgb(var(--c-shadow))]">
                      <span>Soft Voting ROC AUC: <strong>91.35%</strong></span>
                      <span>·</span>
                      <span>Stacking Acc: <strong>85.81%</strong></span>
                    </div>
                  )}

                  <ul className="mt-5 space-y-1.5 text-sm text-charcoal">
                    {project.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Page Footer Actions */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-dashed border-ink/25 pt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setModalProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-terracotta px-4 py-2 text-sm font-semibold text-paper shadow-ink-sm transition hover:-translate-y-0.5"
                    >
                      Open Blueprint
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.links?.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3.5 py-2 font-mono text-xs font-semibold text-ink shadow-[2px_2px_0_rgb(var(--c-shadow))] transition hover:-translate-y-0.5 hover:bg-mustard/40"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.links?.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.links?.githubBackend ? 'Frontend' : 'GitHub'}
                      </a>
                    )}

                    {project.links?.githubBackend && (
                      <a
                        href={project.links.githubBackend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink underline decoration-sage decoration-2 underline-offset-4 hover:text-terracotta"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Backend
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => goTo(pageIdx + 1)}
                    className="font-hand text-2xl text-brown hover:text-terracotta transition"
                  >
                    turn page →
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {modalProject && (
        <Suspense fallback={null}>
          <ProjectDetailModal project={modalProject} onClose={() => setModalProject(null)} />
        </Suspense>
      )}
    </section>
  );
}
