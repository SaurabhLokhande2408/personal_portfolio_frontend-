import { ArrowUpRight, Calendar, Clock, MapPin, Mic2, Users } from 'lucide-react';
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
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                    {leadership.inauguration.attendees}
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

        {/* Compact Inauguration Report Strip: Attendance + Faculty + 5 Student Departments */}
        <div className="mt-8 paper-card-soft bg-linen/70 p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-terracotta">
                Event Report Snapshot
              </p>
              <p className="text-sm text-charcoal leading-relaxed">
                Welcomed <strong className="text-ink">100+ reported attendees</strong> on ground
                ({leadership.inauguration.registerBreakdown}).
              </p>
              <p className="font-mono text-[11px] text-muted leading-relaxed">
                Faculty Coordinator: <span className="text-ink font-semibold">{leadership.inauguration.facultyCoordinator}</span>
                <br />
                Head of Department: <span className="text-ink font-semibold">{leadership.inauguration.hod}</span>
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brown mb-2.5">
                Core Team &amp; 5 Departments Launched (Lead: Saurabh Lokhande)
              </p>
              <div className="flex flex-wrap gap-2">
                {leadership.inauguration.departments.map((dept) => (
                  <div
                    key={dept.name}
                    className="rounded-xl border-[1.75px] border-ink/70 bg-paper px-3 py-2 shadow-[2px_2px_0_rgba(var(--c-shadow),0.14)]"
                  >
                    <p className="font-serif text-sm font-semibold text-ink leading-none">
                      {dept.name}
                      <span className="ml-1.5 font-mono text-[10px] text-terracotta">
                        {dept.count}
                      </span>
                    </p>
                    <p className="mt-1 font-mono text-[9.5px] text-muted">
                      Head: {dept.head}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Meetup Event Images Gallery */}
        {leadership.inauguration.photos?.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-5">
            {leadership.inauguration.photos.map((photo, idx) => (
              <a
                key={photo.url}
                href={idx === 0 ? leadership.inauguration.meetupUrl : leadership.inauguration.groupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group paper-card-soft overflow-hidden bg-paper transition hover:-translate-y-1 hover:shadow-ink ${
                  idx === 0 ? 'md:col-span-8' : 'md:col-span-4'
                }`}
              >
                <div className="aspect-[16/9] md:h-60 md:aspect-auto w-full overflow-hidden bg-linen border-b-[1.75px] border-ink/20">
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3">
                  <span className="font-mono text-[10.5px] font-semibold text-ink">
                    {photo.caption}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-terracotta transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
