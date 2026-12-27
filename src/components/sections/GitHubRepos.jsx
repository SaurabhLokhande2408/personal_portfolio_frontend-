import { useEffect, useMemo, useState } from 'react';
import { Github, Star, GitFork, Search, ExternalLink, RefreshCw } from 'lucide-react';
import { codingProfiles } from '../../data/codingStats';
import { SectionHeading } from '../common/SectionHeading';
import { TiltStage3D } from '../ui/TiltStage3D';
import { playTypeKey, playLinkChime, playHoverTick } from '../../utils/sfx';
import { useInViewportOnce } from '../../hooks/useInViewportOnce';
import { cachedFetchJson } from '../../utils/cachedFetch';

export function GitHubRepos() {
  const [sectionRef, shouldFetch] = useInViewportOnce('450px 0px');
  const [state, setState] = useState({ status: 'idle', repos: [] });
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('All');

  useEffect(() => {
    if (!shouldFetch) return undefined;
    let active = true;
    setState((s) => (s.status === 'ready' ? s : { ...s, status: 'loading' }));
    cachedFetchJson(codingProfiles.githubReposApi, {
      cacheKey: `gh-repos:${codingProfiles.githubUsername}`,
    })
      .then((list) => {
        if (!active) return;
        const clean = Array.isArray(list) ? list : [];
        setState({ status: 'ready', repos: clean });
      })
      .catch(() => {
        if (active) setState({ status: 'error', repos: [] });
      });

    return () => {
      active = false;
    };
  }, [shouldFetch]);

  const languages = useMemo(() => {
    const set = new Set();
    state.repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ['All', ...Array.from(set).sort()];
  }, [state.repos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.repos.filter((r) => {
      const matchLang = lang === 'All' || r.language === lang;
      const matchQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q);
      return matchLang && matchQuery;
    });
  }, [state.repos, query, lang]);

  return (
    <section ref={sectionRef} id="repos" className="relative bg-linen/70 border-y-[1.5px] border-ink/15">
      <div className="chapter-shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <SectionHeading
            title="All GitHub repositories."
            underlineColor="#A65E4F"
          />

          <div className="lg:mb-10 flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-auto">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onKeyDown={(e) => !e.ctrlKey && !e.metaKey && playTypeKey(e.key)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search repos…"
                aria-label="Search GitHub repositories"
                className="w-full sm:w-60 rounded-full border-2 border-ink bg-paper py-2 pl-9 pr-4 text-xs text-ink placeholder:text-muted focus:bg-ivory"
              />
            </div>
            <a
              href={`${codingProfiles.githubProfileUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-4 py-2 font-mono text-[11px] font-semibold text-paper hover:bg-terracotta transition"
            >
              <Github className="h-3.5 w-3.5" />
              View All on GitHub
            </a>
          </div>
        </div>

        {state.status === 'ready' && languages.length > 1 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {languages.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`rounded-full border-[1.75px] px-3 py-1 font-mono text-[11px] font-medium transition ${
                  lang === l
                    ? 'border-ink bg-mustard/80 text-[#1A1815] shadow-[2px_2px_0_rgb(var(--c-shadow))]'
                    : 'border-ink/25 bg-paper text-charcoal hover:border-ink'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        )}

        {(state.status === 'idle' || state.status === 'loading') && (
          <div className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink/30 bg-paper p-10 font-mono text-xs text-muted">
            <RefreshCw className="h-4 w-4 animate-spin" />
            Fetching public repositories from GitHub…
          </div>
        )}

        {state.status === 'ready' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((repo) => (
                <TiltStage3D key={repo.id} maxTilt={5}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={playHoverTick}
                    onClick={playLinkChime}
                    className="paper-card-soft h-full bg-paper p-5 flex flex-col justify-between transition hover:-translate-y-0.5 hover:border-ink"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg font-semibold text-ink break-words leading-snug">
                          {repo.name}
                        </h3>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted mt-1" />
                      </div>
                      {repo.description && (
                        <p className="mt-2 text-xs text-charcoal line-clamp-2 leading-relaxed">
                          {repo.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-ink/20 pt-3 font-mono text-[10px] text-muted">
                      <span className="rounded-full border border-ink/25 bg-ivory px-2 py-0.5 text-ink">
                        {repo.language || 'Misc'}
                      </span>
                      <span className="inline-flex items-center gap-2.5">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3 text-brown" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3 text-brown" />
                          {repo.forks_count}
                        </span>
                      </span>
                    </div>
                  </a>
                </TiltStage3D>
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="mt-4 rounded-xl border border-dashed border-ink/30 bg-paper p-6 text-center font-hand text-2xl text-muted">
                No repositories match that search.
              </p>
            )}
          </>
        )}

        {state.status === 'error' && (
          <div className="paper-card-soft bg-paper p-6 text-sm text-charcoal">
            GitHub API rate limit or offline mode prevented live repo loading. Browse all repositories directly at{' '}
            <a
              href={`${codingProfiles.githubProfileUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-terracotta underline"
            >
              github.com/{codingProfiles.githubUsername}
            </a>
            .
          </div>
        )}
      </div>
    </section>
  );
}
