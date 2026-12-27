import { ArrowUp, MapPin } from 'lucide-react';
import { personal } from '../../data/personal';
import { SocialLinks } from '../ui/SocialLinks';
import { playNavTap, playHoverTick } from '../../utils/sfx';

const NAV_COL_1 = [
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'stack', label: 'Technical Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'engineering', label: 'Architecture' },
];

const NAV_COL_2 = [
  { id: 'leadership', label: 'Leadership & AWS SBG' },
  { id: 'activity', label: 'GitHub & LeetCode' },
  { id: 'repos', label: 'Repositories' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const scrollTo = (id) => {
    playNavTap();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollTop = () => {
    playNavTap();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2 border-ink bg-linen text-ink">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-8 md:pr-14 lg:px-12 lg:pr-16 xl:px-16 py-10 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Identity column */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2 border-ink bg-mustard/85 shadow-[2px_2px_0_rgb(var(--c-shadow))]">
                <img
                  src="/images/saurabh.dev.jpeg"
                  alt={personal.fullName}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-tight text-ink leading-none">
                  {personal.fullName}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                  Engineering Portfolio
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm text-charcoal leading-relaxed pt-1">
              Building machine learning systems, full-stack products, and AI agent workflows.
            </p>

            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              {personal.location}
            </p>
          </div>

          {/* Quick links col 1 */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brown mb-4">
              Portfolio
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_COL_1.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => scrollTo(item.id)}
                    className="text-charcoal transition hover:text-terracotta hover:underline underline-offset-4"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links col 2 */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brown mb-4">
              Highlights
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_COL_2.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={playHoverTick}
                    onClick={() => scrollTo(item.id)}
                    className="text-charcoal transition hover:text-terracotta hover:underline underline-offset-4"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Top column */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brown mb-4">
                Connect
              </h4>
              <SocialLinks compact />
            </div>

            <div>
              <button
                type="button"
                onClick={scrollTop}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 font-mono text-xs font-semibold text-ink shadow-ink-sm transition hover:-translate-y-0.5 hover:bg-mustard/50"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Top
              </button>
            </div>
          </div>
        </div>

        {/* Bottom legal / meta hairline */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t-[1.5px] border-dashed border-ink/25 pt-6 font-mono text-[11px] text-muted">
          <p>&copy; {new Date().getFullYear()} {personal.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
