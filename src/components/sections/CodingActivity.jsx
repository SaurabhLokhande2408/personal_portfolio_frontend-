import { useEffect, useMemo, useState } from 'react';
import { Flame, Github, Code2, ExternalLink, RefreshCw } from 'lucide-react';
import { codingProfiles } from '../../data/codingStats';
import { SectionHeading } from '../common/SectionHeading';
import { ContributionHeatmap } from '../ui/ContributionHeatmap';
import { DepthLayer } from '../animations/DepthElement';
import { TiltStage3D } from '../ui/TiltStage3D';
import { useInViewportOnce } from '../../hooks/useInViewportOnce';
import { cachedFetchJson } from '../../utils/cachedFetch';

function computeStreaks(days) {
  let maxStreak = 0;
  let running = 0;
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  for (const d of sorted) {
    if (d.count > 0) {
      running += 1;
      if (running > maxStreak) maxStreak = running;
    } else {
      running = 0;
    }
  }
  let currentStreak = 0;
  for (let i = sorted.length - 1; i >= 0; i -= 1) {
    if (sorted[i].count > 0) currentStreak += 1;
    else if (i < sorted.length - 1) break;
  }
  return { maxStreak, currentStreak };
}

export function CodingActivity() {
  const [sectionRef, shouldFetch] = useInViewportOnce('450px 0px');
  const [ghState, setGhState] = useState({ status: 'idle', days: [], total: 0 });
  const [lcState, setLcState] = useState({
    status: codingProfiles.leetcodeUsername ? 'idle' : 'unconfigured',
    days: [],
    total: 0,
    solved: null,
  });

  useEffect(() => {
    if (!shouldFetch) return undefined;
    let active = true;
    setGhState((s) => (s.status === 'ready' ? s : { ...s, status: 'loading' }));
    cachedFetchJson(codingProfiles.githubContributionsApi, {
      cacheKey: `gh-contrib:${codingProfiles.githubUsername}`,
    })
      .then((data) => {
        if (!active) return;
        const list = (data.contributions || []).map((c) => ({
          date: c.date,
          count: c.count || 0,
          level: c.level ?? 0,
        }));
        const total =
          data.total?.lastYear ?? list.reduce((sum, item) => sum + item.count, 0);
        setGhState({ status: 'ready', days: list, total });
      })
      .catch(() => {
        if (active) setGhState({ status: 'error', days: [], total: 0 });
      });

    return () => {
      active = false;
    };
  }, [shouldFetch]);

  useEffect(() => {
    if (!shouldFetch || !codingProfiles.leetcodeUsername) return undefined;
    let active = true;
    setLcState((s) => (s.status === 'ready' ? s : { ...s, status: 'loading' }));

    const primaryUrl =
      codingProfiles.leetcodePrimaryApi ||
      `https://leetcode-api-faisalshohag.vercel.app/${codingProfiles.leetcodeUsername}`;
    const fallbackUrl = `${codingProfiles.leetcodeApiBase}/${codingProfiles.leetcodeUsername}/calendar`;

    const applyCalendar = (data) => {
      if (!active) return;
      const rawCal =
        typeof data.submissionCalendar === 'string'
          ? JSON.parse(data.submissionCalendar)
          : data.submissionCalendar || {};
      const countByDate = {};
      Object.entries(rawCal).forEach(([ts, cnt]) => {
        const iso = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
        countByDate[iso] = (countByDate[iso] || 0) + (Number(cnt) || 0);
      });

      const days = [];
      const today = new Date();
      for (let i = 364; i >= 0; i -= 1) {
        const dt = new Date(today);
        dt.setDate(today.getDate() - i);
        const iso = dt.toISOString().slice(0, 10);
        const count = countByDate[iso] || 0;
        days.push({
          date: iso,
          count,
          level: count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4,
        });
      }
      const total = days.reduce((s, d) => s + d.count, 0);
      const solved =
        typeof data.totalSolved === 'number'
          ? {
              total: data.totalSolved,
              easy: data.easySolved ?? 0,
              medium: data.mediumSolved ?? 0,
              hard: data.hardSolved ?? 0,
            }
          : null;
      setLcState({ status: 'ready', days, total, solved });
    };

    cachedFetchJson(primaryUrl, {
      cacheKey: `lc-profile:${codingProfiles.leetcodeUsername}`,
    })
      .then(applyCalendar)
      .catch(() =>
        cachedFetchJson(fallbackUrl, {
          cacheKey: `lc-cal:${codingProfiles.leetcodeUsername}`,
        })
          .then(applyCalendar)
          .catch(() => {
            if (active) setLcState({ status: 'error', days: [], total: 0, solved: null });
          })
      );

    return () => {
      active = false;
    };
  }, [shouldFetch]);

  const ghStreaks = useMemo(() => computeStreaks(ghState.days), [ghState.days]);
  const lcStreaks = useMemo(() => computeStreaks(lcState.days), [lcState.days]);

  return (
    <section ref={sectionRef} id="activity" className="relative bg-ivory">
      <div className="chapter-shell">
        <SectionHeading
          title="GitHub &amp; LeetCode."
          underlineColor="#89947D"
        />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
          {/* GitHub Heatmap */}
          <DepthLayer mode="splitLeft" offset={32} className="h-full">
          <TiltStage3D maxTilt={4} className="h-full">
            <div className="paper-card h-full bg-paper p-6 sm:p-7 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-sage/35 text-ink">
                    <Github className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-ink leading-tight">
                      GitHub Activity
                    </h3>
                    <p className="font-mono text-[11px] text-muted">
                      @{codingProfiles.githubUsername}
                    </p>
                  </div>
                </div>
                <a
                  href={codingProfiles.githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-terracotta underline underline-offset-4"
                >
                  Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {(ghState.status === 'idle' || ghState.status === 'loading') && (
                <div className="flex items-center gap-2 rounded-xl border border-dashed border-ink/30 bg-ivory p-8 font-mono text-xs text-muted justify-center">
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Loading live GitHub contributions…
                </div>
              )}

              {ghState.status === 'ready' && (
                <>
                  <div className="mb-4 flex flex-wrap gap-3">
                    <span className="rounded-lg border-[1.5px] border-ink bg-linen px-3 py-1 font-mono text-xs text-ink">
                      <strong>{ghState.total}</strong> contributions (last yr)
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-ink bg-mustard/35 px-3 py-1 font-mono text-xs text-ink">
                      <Flame className="h-3.5 w-3.5 text-terracotta" />
                      Best streak: <strong>{ghStreaks.maxStreak}d</strong>
                    </span>
                  </div>
                  <ContributionHeatmap days={ghState.days} unitLabel="contributions" variant="github" />
                </>
              )}

              {ghState.status === 'error' && (
                <div className="rounded-xl border border-dashed border-ink/35 bg-ivory p-6 text-sm text-charcoal">
                  Could not load live GitHub heatmap right now. Visit{' '}
                  <a
                    href={codingProfiles.githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-terracotta underline"
                  >
                    github.com/{codingProfiles.githubUsername}
                  </a>{' '}
                  directly.
                </div>
              )}
            </div>
          </TiltStage3D>
          </DepthLayer>

          {/* LeetCode Streak Heatmap */}
          <DepthLayer mode="splitRight" offset={32} className="h-full">
          <TiltStage3D maxTilt={4} className="h-full">
            <div className="paper-card h-full bg-paper p-6 sm:p-7 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-mustard/80 text-[#1A1815]">
                    <Code2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-ink leading-tight">
                      LeetCode Streak
                    </h3>
                    <p className="font-mono text-[11px] text-muted">
                      {codingProfiles.leetcodeUsername
                        ? `@${codingProfiles.leetcodeUsername}`
                        : 'Username not set yet'}
                    </p>
                  </div>
                </div>
                {codingProfiles.leetcodeUsername && (
                  <a
                    href={`https://leetcode.com/u/${codingProfiles.leetcodeUsername}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-terracotta underline underline-offset-4"
                  >
                    Profile
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              {lcState.status === 'unconfigured' && (
                <div className="rounded-2xl border-2 border-dashed border-ink/35 bg-ivory p-6 text-sm text-charcoal space-y-2">
                  <p className="font-serif text-xl font-semibold text-ink">
                    Ready for your live LeetCode heatmap
                  </p>
                  <p className="text-xs text-muted leading-relaxed">
                    To avoid fake streaks, no sample data is shown. Add your handle in{' '}
                    <code className="rounded bg-linen px-1.5 py-0.5 text-ink">
                      src/data/codingStats.js
                    </code>{' '}
                    (<code className="rounded bg-linen px-1.5 py-0.5 text-ink">leetcodeUsername</code>) and it will load live submissions automatically.
                  </p>
                </div>
              )}

              {(lcState.status === 'idle' || lcState.status === 'loading') && (
                <div className="flex items-center gap-2 rounded-xl border border-dashed border-ink/30 bg-ivory p-8 font-mono text-xs text-muted justify-center">
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Loading live LeetCode calendar…
                </div>
              )}

              {lcState.status === 'ready' && (
                <>
                  <div className="mb-4 flex flex-wrap gap-2.5">
                    {lcState.solved && (
                      <span className="rounded-lg border-[1.5px] border-ink bg-sage/25 px-3 py-1 font-mono text-xs text-ink">
                        <strong>{lcState.solved.total}</strong> solved ({lcState.solved.easy}E · {lcState.solved.medium}M{lcState.solved.hard > 0 ? ` · ${lcState.solved.hard}H` : ''})
                      </span>
                    )}
                    <span className="rounded-lg border-[1.5px] border-ink bg-linen px-3 py-1 font-mono text-xs text-ink">
                      <strong>{lcState.total}</strong> submissions (last yr)
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-ink bg-terracotta/20 px-3 py-1 font-mono text-xs text-ink">
                      <Flame className="h-3.5 w-3.5 text-terracotta" />
                      Current: <strong>{lcStreaks.currentStreak}d</strong> · Best:{' '}
                      <strong>{lcStreaks.maxStreak}d</strong>
                    </span>
                  </div>
                  <ContributionHeatmap days={lcState.days} unitLabel="submissions" variant="leetcode" />
                </>
              )}

              {lcState.status === 'error' && (
                <div className="rounded-xl border border-dashed border-ink/35 bg-ivory p-6 text-sm text-charcoal">
                  Live LeetCode calendar endpoint did not respond. Retry later or check{' '}
                  <code className="rounded bg-linen px-1.5 py-0.5 text-xs">
                    leetcodeApiBase
                  </code>{' '}
                  in <code className="rounded bg-linen px-1.5 py-0.5 text-xs">src/data/codingStats.js</code>.
                </div>
              )}
            </div>
          </TiltStage3D>
          </DepthLayer>
        </div>
      </div>
    </section>
  );
}
