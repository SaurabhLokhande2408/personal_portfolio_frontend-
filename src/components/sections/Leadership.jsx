import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Mic2,
  Plus,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import { leadership } from '../../data/experience';
import { SectionHeading } from '../common/SectionHeading';
import { LeadershipIllustration } from '../illustrations/LeadershipIllustration';
import { ScrollParallax } from '../animations/ScrollParallax';
import { DepthLayer } from '../animations/DepthElement';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playClickPop, playHoverTick } from '../../utils/sfx';

export function Leadership() {
  const reduced = useReducedMotion();
  const [expandedId, setExpandedId] = useState(leadership.events[0]?.id ?? null);

  const toggleEvent = (id) => {
    playClickPop();
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="leadership" className="relative bg-ivory">
      <div className="chapter-shell pb-10">
        {/* ================================================================
            PART 1: MAIN AWS SBG OVERVIEW — SAURABH AS LEAD
           ================================================================ */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <SectionHeading
            title="AWS Student Builder Group."
            note="RMDSTIC, Pune · student leadership role"
            underlineColor="#89947D"
          />

          <a
            href={leadership.groupUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={playHoverTick}
            className="sm:mb-9 inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-4 py-2 font-mono text-xs font-semibold text-ink shadow-ink-sm transition hover:-translate-y-0.5 hover:bg-mustard/50"
          >
            AWS SBG on Meetup
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Illustrated Meetup Scene */}
          <div className="lg:col-span-7">
            <ScrollParallax offset={22} rotate={-0.7}>
              <div className="paper-card sketch-plate p-5 sm:p-8 relative">
                <div className="tape-strip -top-3 left-10 -rotate-3" aria-hidden="true" />
                <LeadershipIllustration />
              </div>
            </ScrollParallax>
          </div>

          {/* Lead Identity + Stats + Departments */}
          <DepthLayer mode="column" offset={32} className="lg:col-span-5">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3.5">
                {leadership.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="paper-card-soft bg-linen p-4 text-center"
                  >
                    <p className="font-serif text-3xl font-bold text-terracotta">
                      {item.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="paper-card bg-paper p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-dashed border-ink/25 pb-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-terracotta">
                    Student Builder Group Lead
                  </span>
                  <span className="rounded-full border border-ink/30 bg-sage/25 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-ink">
                    Saurabh Lokhande
                  </span>
                </div>

                <p className="mt-3 text-sm text-charcoal leading-relaxed">
                  {leadership.summary}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {leadership.departments.map((dept) => (
                    <span
                      key={dept.name}
                      className="rounded-lg border border-ink/25 bg-ivory px-2.5 py-1 font-mono text-[10px] text-ink"
                      title={`Head: ${dept.head}`}
                    >
                      {dept.name}
                      <span className="ml-1.5 font-bold text-terracotta">{dept.count}</span>
                    </span>
                  ))}
                </div>

                <p className="mt-3.5 border-t border-dashed border-ink/20 pt-3 font-mono text-[10px] text-muted leading-relaxed">
                  Faculty Coordinator:{' '}
                  <span className="font-semibold text-ink">{leadership.facultyCoordinator}</span>
                  {' · '}HOD:{' '}
                  <span className="font-semibold text-ink">{leadership.hod}</span>
                </p>
              </div>
            </div>
          </DepthLayer>
        </div>

        {/* ================================================================
            PART 2: CREATIVE, EXPANDABLE EVENTS LOGBOOK
            Add new events simply by appending to leadership.events in experience.js
           ================================================================ */}
        <div className="mt-14 pt-10 border-t-[1.5px] border-dashed border-ink/25">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-terracotta">
                <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                Event Logbook · Under My Leadership
              </p>
              <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                Events we&apos;ve run.
              </h3>
            </div>

            <span className="font-hand text-2xl text-brown">
              {leadership.events.length} logged · more coming soon ↓
            </span>
          </div>

          {/* Vertical ticket-stub timeline */}
          <div className="relative space-y-5 pl-6 sm:pl-10">
            {/* Dashed vertical ink rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[9px] sm:left-[15px] top-3 bottom-3 w-[2px] border-l-2 border-dashed border-ink/30"
            />

            {leadership.events.map((ev) => {
              const isOpen = expandedId === ev.id;
              return (
                <article key={ev.id} className="relative">
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] sm:-left-[34px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-ink"
                    style={{ backgroundColor: ev.accent || '#A65E4F' }}
                  />

                  {/* Perforated Paper Event Ticket */}
                  <div className="paper-card bg-paper overflow-hidden transition-shadow hover:shadow-ink-lg">
                    {/* Top colored stub stripe */}
                    <div
                      className="h-1.5 w-full"
                      style={{ backgroundColor: ev.accent || '#A65E4F' }}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-12">
                      {/* Left perforated stub: Event Code + Date + Mode */}
                      <div className="md:col-span-3 flex md:flex-col justify-between md:justify-center items-center md:items-start gap-2 bg-mustard/20 px-5 py-4 md:py-6 border-b-2 md:border-b-0 md:border-r-2 border-dashed border-ink/30">
                        <span
                          className="inline-block rounded-full border-[1.75px] border-ink bg-paper px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-ink"
                        >
                          {ev.code}
                        </span>
                        <div className="text-right md:text-left md:mt-2">
                          <p className="font-serif text-xl font-bold text-ink leading-tight">
                            {ev.date}
                          </p>
                          <p className="font-mono text-[10px] text-brown mt-0.5">
                            {ev.time}
                          </p>
                        </div>
                        <span className="hidden md:inline-block mt-2 rounded-full border border-ink/30 bg-paper px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-ink">
                          {ev.mode}
                        </span>
                      </div>

                      {/* Right main ticket body */}
                      <div className="md:col-span-9 p-5 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <span
                              className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                              style={{ color: ev.accent || '#A65E4F' }}
                            >
                              {ev.tag}
                            </span>
                            <h4 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                              {ev.title}
                            </h4>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {ev.meetupUrl && (
                              <a
                                href={ev.meetupUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onMouseEnter={playHoverTick}
                                className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-terracotta px-3.5 py-1.5 font-mono text-[10.5px] font-semibold text-paper shadow-[2px_2px_0_rgb(var(--c-shadow))] transition hover:-translate-y-0.5"
                              >
                                Meetup
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => toggleEvent(ev.id)}
                              aria-expanded={isOpen}
                              className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-ivory px-3 py-1.5 font-mono text-[10.5px] font-semibold text-ink transition hover:bg-mustard/50"
                            >
                              {isOpen ? 'Hide details' : 'View highlights'}
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </div>

                        {/* Quick metadata chips */}
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] text-charcoal">
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                            {ev.attendees}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Mic2 className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                            {ev.speaker}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                            {ev.location}
                          </span>
                        </div>

                        {/* Expandable Details Drawer */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              key={`${ev.id}-details`}
                              initial={reduced ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={reduced ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mt-4 pt-4 border-t border-dashed border-ink/25 space-y-3.5">
                                <p className="text-sm text-charcoal leading-relaxed">
                                  {ev.summary}
                                </p>

                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal">
                                  {ev.highlights.map((line) => (
                                    <li
                                      key={line}
                                      className="flex items-start gap-2 rounded-xl border border-ink/15 bg-ivory px-3 py-2"
                                    >
                                      <Sparkles
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta"
                                        aria-hidden="true"
                                      />
                                      <span>{line}</span>
                                    </li>
                                  ))}
                                </ul>

                                {ev.registerNote && (
                                  <p className="font-mono text-[10.5px] text-muted">
                                    Attendance note: {ev.registerNote}.
                                  </p>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Future-event expandable placeholder stub */}
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[34px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-dashed border-ink/40 bg-ivory"
              />
              <a
                href={leadership.groupUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHoverTick}
                className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-ink/35 bg-linen/50 px-5 py-4 transition hover:border-ink hover:bg-linen"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-[1.75px] border-dashed border-ink/45 bg-paper text-terracotta">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-lg font-semibold text-ink">
                      Next event coming soon…
                    </p>
                    <p className="font-mono text-[10.5px] text-muted">
                      Hands-on workshops, cloud demos &amp; builder sessions ahead on Meetup.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-terracotta group-hover:underline underline-offset-4">
                  Follow AWS SBG
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
