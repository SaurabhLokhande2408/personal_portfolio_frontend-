import { ArrowUpRight, Calendar, Clock, MapPin, Mic2 } from 'lucide-react';
import { leadership } from '../../data/experience';
import { SectionHeading } from '../common/SectionHeading';
import { LeadershipIllustration } from '../illustrations/LeadershipIllustration';
import { ScrollParallax } from '../animations/ScrollParallax';
import { DepthLayer } from '../animations/DepthElement';

export function Leadership() {
  return (
    <section id="leadership" className="relative bg-ivory">
      <div className="chapter-shell pb-10">
        <SectionHeading
          title="AWS Student Builder Group."
          note="RMDSTIC, Pune · student leadership role"
          underlineColor="#89947D"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Big Scroll-Parallax Illustrated Meetup */}
          <div className="lg:col-span-7">
            <ScrollParallax offset={24} rotate={-0.8}>
              <div className="paper-card sketch-plate p-5 sm:p-8 relative">
                <div className="tape-strip -top-3 left-10 -rotate-3" aria-hidden="true" />
                <LeadershipIllustration />
              </div>
            </ScrollParallax>
          </div>

          {/* Compact Event Ticket Stub + Stats overtaking the illustration */}
          <DepthLayer mode="column" offset={36} className="lg:col-span-5">
            <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3.5">
              {leadership.highlights.map((item) => (
                <div
                  key={item.label}
                  className="paper-card-soft bg-linen p-4 text-center"
                >
                  <p className="font-serif text-3xl font-bold text-terracotta">{item.value}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="paper-card bg-mustard/25 p-6">
                <div className="flex items-center justify-between gap-2 border-b-[1.5px] border-dashed border-ink/30 pb-2.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-brown">
                    Chapter Launch · Meetup
                  </span>
                  <span className="rounded-full border border-ink/40 bg-paper px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-ink">
                    {leadership.inauguration.mode}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  {leadership.inauguration.event}
                </h3>
                <p className="mt-2 text-xs text-charcoal leading-relaxed">
                  {leadership.inauguration.description}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] text-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                    {leadership.inauguration.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                    {leadership.inauguration.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                    {leadership.inauguration.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mic2 className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                    {leadership.inauguration.guestSpeaker}
                  </span>
                </div>

                <ul className="mt-3.5 space-y-1.5 border-t border-dashed border-ink/20 pt-3 text-xs text-charcoal">
                  {leadership.inauguration.highlights.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={leadership.inauguration.meetupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-terracotta px-3.5 py-1.5 font-mono text-[11px] font-semibold text-paper shadow-[2px_2px_0_rgb(var(--c-shadow))] transition hover:-translate-y-0.5"
                  >
                    View on Meetup
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={leadership.inauguration.groupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-ink underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta"
                  >
                    AWS SBG Group
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </DepthLayer>
        </div>
      </div>
    </section>
  );
}
