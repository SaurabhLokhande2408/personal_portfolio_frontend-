import { Github, Linkedin, ExternalLink } from 'lucide-react';
import { socialLinks } from '../../data/socialLinks';
import { playLinkChime, playHoverTick } from '../../utils/sfx';

const ICONS = {
  github: Github,
  linkedin: Linkedin,
};

export function SocialLinks({ compact = false }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {socialLinks.map((item) => {
        const Icon = ICONS[item.id] || ExternalLink;
        if (!item.url) {
          return (
            <span
              key={item.id}
              className="inline-flex items-center gap-2 rounded-full border-[1.75px] border-dashed border-ink/40 bg-ivory px-3.5 py-1.5 font-mono text-[11px] text-muted"
              title={item.handle}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label} (later)
            </span>
          );
        }
        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={playHoverTick}
            onClick={playLinkChime}
            className={`inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper text-ink shadow-ink-sm transition hover:-translate-y-0.5 hover:bg-mustard/35 ${
              compact ? 'px-3 py-1.5 font-mono text-[11px]' : 'px-4 py-2 text-xs font-semibold'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{compact ? item.label : item.handle}</span>
          </a>
        );
      })}
    </div>
  );
}
