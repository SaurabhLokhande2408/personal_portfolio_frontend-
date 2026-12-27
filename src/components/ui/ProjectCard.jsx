import { ArrowUpRight, Github } from 'lucide-react';
import { TechBadge } from './TechBadge';
import { PipelineDiagram } from './PipelineDiagram';

export function ProjectCard({ project, onOpen }) {
  return (
    <article
      className="group tech-surface relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 transition duration-300 hover:border-cyan/40 hover:shadow-glow"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full opacity-15 blur-3xl transition duration-500 group-hover:opacity-30"
        style={{ background: project.accent }}
        aria-hidden="true"
      />

      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span style={{ color: project.accent }}>{project.index}</span>
            <span>·</span>
            <span>{project.category}</span>
          </div>
          <span className="rounded-full border border-line bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-bright tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-cyan/80">{project.fullName}</p>
        <p className="mt-3 text-sm text-muted leading-relaxed">{project.tagline}</p>

        <div className="mt-5 rounded-xl border border-line bg-void/60 p-3.5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted">
            Architecture Flow
          </p>
          <PipelineDiagram steps={project.pipeline} accent={project.accent} compact />
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-bright transition hover:text-cyan"
        >
          Inspect Blueprint
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        {project.links?.github ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition hover:text-bright"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Repository
          </a>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted/70">
            Repo Link Editable
          </span>
        )}
      </div>
    </article>
  );
}
