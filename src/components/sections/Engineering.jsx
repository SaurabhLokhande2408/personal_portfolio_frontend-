import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, ShieldCheck, Sparkles, Server } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { ArcReactorScroll } from '../common/SuperheroAccents';
import { DepthLayer } from '../animations/DepthElement';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playClickPop, playHoverTick } from '../../utils/sfx';

const BLUEPRINTS = [
  {
    id: 'meow',
    label: 'MEOW · ML Platform',
    tag: 'Vercel + AWS EC2',
    icon: Cpu,
    accent: '#A65E4F',
    title: 'Distributed ML Training Workbench',
    challenge: 'Running 750 hyperparameter fits inside a normal web request times out HTTP connections and freezes the UI.',
    decision: 'Decoupled training into FastAPI multiprocessing workers with live WebSocket log streaming and job cancellation, served behind Caddy HTTPS on AWS EC2.',
    liveUrl: 'https://customer-churn-engine-frontend.vercel.app/',
    stages: [
      {
        name: 'React Client',
        role: 'Vercel',
        detail: 'Uploads dataset, selects algorithms/hyperparameters, and subscribes to live training logs over WebSocket.',
      },
      {
        name: 'Caddy Proxy',
        role: 'HTTPS / WSS',
        detail: 'Handles automatic Let’s Encrypt TLS certificates and upgrades WebSocket connections to the EC2 backend.',
      },
      {
        name: 'Worker Pool',
        role: 'FastAPI + MP',
        detail: 'Runs 9 classifiers & 5-fold RandomizedSearchCV (750 fits) in isolated worker processes with clean cancellation.',
      },
      {
        name: 'Ensembles',
        role: 'Soft Vote & Stack',
        detail: 'Combines XGBoost, CatBoost & LightGBM (91.35% ROC AUC) and persists artifacts for comparison.',
      },
    ],
  },
  {
    id: 'knight-eyes',
    label: 'Knight Eyes · Client',
    tag: 'Production Web',
    icon: ShieldCheck,
    accent: '#4F8062',
    title: 'Lead-Capture & Search-Optimized Business Site',
    challenge: 'A local security firm needed reliable customer inquiries without spam, plus better visibility in both Google Search and AI answer engines.',
    decision: 'Paired a fast Next.js frontend with a locked-down FastAPI mailer (CAPTCHA + CORS), then audited branded search for SEO, GEO & AEO.',
    liveUrl: 'https://knighteyesservices.com/',
    stages: [
      {
        name: 'Next.js UI',
        role: 'Frontend',
        detail: 'Responsive service pages, clear CTAs, and structured metadata designed for both users and LLM crawlers.',
      },
      {
        name: 'Spam Guard',
        role: 'CAPTCHA + CORS',
        detail: 'Blocks automated form submissions and restricts API access strictly to the production domain.',
      },
      {
        name: 'FastAPI Mailer',
        role: 'Backend',
        detail: 'Validates inquiry payloads with Pydantic and dispatches verified email alerts asynchronously.',
      },
      {
        name: 'SEO / GEO / AEO',
        role: 'Discoverability',
        detail: 'Improved branded search accuracy, removed unwanted abbreviations, and boosted AI recommendation readability.',
      },
    ],
  },
  {
    id: 'gringotts',
    label: 'Gringotts · Auth',
    tag: 'FastAPI + JWT',
    icon: Server,
    accent: '#B8893A',
    title: 'Dependency-Injected Auth & Live Market Watchlist',
    challenge: 'Most beginner auth tutorials copy boilerplate without handling password hashing, token expiration claims, or flaky market APIs.',
    decision: 'Hand-wrote the full FastAPI dependency chain (get_token → verify_token), bcrypt hashing, JWT claims (exp/iat/jti), and resilient yahooquery fallbacks.',
    liveUrl: null,
    stages: [
      {
        name: 'Login Gate',
        role: 'Bcrypt Hash',
        detail: 'Hashes passwords securely with passlib bcrypt before persisting user accounts via SQLAlchemy.',
      },
      {
        name: 'JWT Signer',
        role: 'python-jose',
        detail: 'Issues signed tokens with explicit expiration (exp), issued-at (iat), and unique token ID (jti) claims.',
      },
      {
        name: 'Route Guard',
        role: 'Depends()',
        detail: 'Composable FastAPI dependency validates bearer tokens and injects the authenticated user into every protected route.',
      },
      {
        name: 'Quote Fallback',
        role: 'yahooquery',
        detail: 'Fetches live quotes with automatic fallback across regular → preMarket → postMarket feeds.',
      },
    ],
  },
  {
    id: 'agents',
    label: 'Marcus & Lucia · AI',
    tag: 'Agentic Pipelines',
    icon: Sparkles,
    accent: '#3D7EA8',
    title: 'Multi-Step Autonomous Research Pipelines',
    challenge: 'Single-shot LLM prompts hallucinate business details and fail when prospecting or mapping real competitors.',
    decision: 'Broke the workflow into deterministic stages: web discovery first, concrete signal inspection second, and structured Groq LLM synthesis last.',
    liveUrl: null,
    stages: [
      {
        name: 'Discovery',
        role: 'Tavily API',
        detail: 'Gathers live candidate businesses, domains, and competitor mentions from fresh web search results.',
      },
      {
        name: 'Signal Audit',
        role: 'Presence Check',
        detail: 'Inspects websites, social presence, and tracking signals (e.g. Meta Pixel readiness) before scoring.',
      },
      {
        name: 'Entity Match',
        role: 'Record Linkage',
        detail: 'Explores probabilistic entity resolution to avoid duplicating or confusing similarly named companies.',
      },
      {
        name: 'LLM Synthesis',
        role: 'Groq Inference',
        detail: 'Converts verified signals into lead qualification briefs, strategic insights, or outreach drafts.',
      },
    ],
  },
];

const LIVE_SITES = [
  {
    name: 'Arthirmus',
    badge: 'Studio · Live',
    url: 'https://www.arthirmus.in/',
    note: 'AI engineering & software studio website I built and co-founded.',
  },
  {
    name: 'Knight Eyes Security',
    badge: 'Client · Live',
    url: 'https://knighteyesservices.com/',
    note: 'Full-stack security services site with CAPTCHA & SEO/GEO/AEO.',
  },
  {
    name: 'MEOW Workbench',
    badge: 'Vercel + EC2',
    url: 'https://customer-churn-engine-frontend.vercel.app/',
    note: 'ML evaluation platform (frontend on Vercel, backend on AWS EC2).',
  },
  {
    name: 'KushalAI',
    badge: 'Demo Frontend',
    url: 'https://kushalai.vercel.app/',
    note: 'Interactive AI frontend prototype on Vercel (backend not built yet).',
  },
];

export function Engineering() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState(BLUEPRINTS[0].id);
  const [stageIdx, setStageIdx] = useState(0);

  const active = BLUEPRINTS.find((b) => b.id === activeId) || BLUEPRINTS[0];
  const currentStage = active.stages[stageIdx] || active.stages[0];
  const Icon = active.icon;

  const selectBlueprint = (id) => {
    playClickPop();
    setActiveId(id);
    setStageIdx(0);
  };

  return (
    <section id="engineering" className="relative bg-paper/75 border-y-[1.5px] border-ink/15">
      <div className="chapter-shell">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <SectionHeading
            index="05"
            eyebrow="System Design · Real Builds"
            title="How I actually build them."
            note="click any stage to inspect →"
            underlineColor="#795548"
          />
          <ArcReactorScroll className="sm:mb-8" />
        </div>

        {/* Blueprint selector tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {BLUEPRINTS.map((item) => {
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={playHoverTick}
                onClick={() => selectBlueprint(item.id)}
                className={`rounded-full border-2 px-4 py-2 font-serif text-sm sm:text-base font-semibold transition ${
                  selected
                    ? 'border-ink bg-mustard/80 text-[#1A1815] shadow-ink-sm -translate-y-0.5'
                    : 'border-ink/25 bg-ivory text-charcoal hover:border-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Interactive Real-Project Blueprint */}
          <DepthLayer mode="splitLeft" offset={28} className="lg:col-span-8">
            <div className="paper-card h-full bg-ivory p-6 sm:p-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink text-[#FFFDF9] shadow-[2px_2px_0_rgb(var(--c-shadow))]"
                        style={{ backgroundColor: active.accent }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p
                          className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                          style={{ color: active.accent }}
                        >
                          {active.tag}
                        </p>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                          {active.title}
                        </h3>
                      </div>
                    </div>

                    {active.liveUrl && (
                      <a
                        href={active.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3.5 py-1.5 font-mono text-[11px] font-semibold text-ink shadow-[2px_2px_0_rgb(var(--c-shadow))] transition hover:-translate-y-0.5 hover:bg-mustard/50"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {/* Problem vs Decision */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="rounded-xl border-[1.75px] border-ink/25 bg-paper p-4">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                        The Bottleneck
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-charcoal leading-relaxed">
                        {active.challenge}
                      </p>
                    </div>
                    <div className="rounded-xl border-[1.75px] border-ink/25 bg-sage/15 p-4">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                        Engineering Call
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-charcoal leading-relaxed">
                        {active.decision}
                      </p>
                    </div>
                  </div>

                  {/* Clickable Pipeline Stages */}
                  <div className="mt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brown mb-2.5">
                      Request / Data Flow (click a stage)
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {active.stages.map((st, idx) => {
                        const isPicked = idx === stageIdx;
                        return (
                          <button
                            key={st.name}
                            type="button"
                            onMouseEnter={playHoverTick}
                            onClick={() => {
                              playClickPop();
                              setStageIdx(idx);
                            }}
                            className={`relative rounded-xl border-2 px-3 py-3 text-left transition ${
                              isPicked
                                ? 'border-ink bg-paper shadow-ink-sm -translate-y-0.5'
                                : 'border-ink/25 bg-paper/65 hover:border-ink/70'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className="font-mono text-[9.5px] font-bold"
                                style={{ color: isPicked ? active.accent : 'rgb(var(--c-muted))' }}
                              >
                                0{idx + 1}
                              </span>
                              {idx < active.stages.length - 1 && (
                                <ArrowRight className="h-3 w-3 text-muted hidden sm:block" aria-hidden="true" />
                              )}
                            </div>
                            <p className="mt-1 font-serif text-base font-semibold text-ink leading-tight">
                              {st.name}
                            </p>
                            <p className="mt-0.5 font-mono text-[9.5px] text-brown">
                              {st.role}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Live selected stage readout */}
              <div
                className="mt-5 rounded-xl border-2 border-dashed bg-paper px-4 py-3.5 transition-colors"
                style={{ borderColor: active.accent }}
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: active.accent }}>
                  Stage 0{stageIdx + 1} · {currentStage.name} ({currentStage.role})
                </p>
                <p className="mt-1 text-sm text-charcoal leading-relaxed">
                  {currentStage.detail}
                </p>
              </div>
            </div>
          </DepthLayer>

          {/* RIGHT: Clean Live Deployments Quick Directory */}
          <DepthLayer mode="splitRight" offset={28} className="lg:col-span-4">
            <div className="paper-card-soft h-full bg-paper p-5 sm:p-6 flex flex-col">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-terracotta">
                Deployed on the Web
              </p>
              <h4 className="mt-1 font-serif text-2xl font-semibold text-ink">
                Live URLs
              </h4>
              <p className="mt-1 text-xs text-muted">
                Production websites, apps, and prototypes currently live.
              </p>

              <div className="mt-5 flex flex-col gap-3 flex-1">
                {LIVE_SITES.map((site) => (
                  <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={playHoverTick}
                    className="group rounded-xl border-[1.75px] border-ink/25 bg-ivory p-3.5 transition hover:-translate-y-0.5 hover:border-ink hover:shadow-ink-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded-full border border-ink/20 bg-paper px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-brown">
                          {site.badge}
                        </span>
                        <h5 className="mt-1.5 font-serif text-lg font-semibold text-ink group-hover:text-terracotta transition-colors">
                          {site.name}
                        </h5>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-terracotta transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-xs text-charcoal leading-relaxed">
                      {site.note}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </DepthLayer>
        </div>
      </div>
    </section>
  );
}
