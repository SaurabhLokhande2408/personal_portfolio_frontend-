import { Calendar, MapPin, Mic2 } from 'lucide-react';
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
                <div className="flex items-center justify-between border-b-[1.5px] border-dashed border-ink/30 pb-2.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-brown">
                    Chapter Launch
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  {leadership.inauguration.event}
                </h3>
                <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs text-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-terracotta" />
                    {leadership.inauguration.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-terracotta" />
                    {leadership.inauguration.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mic2 className="h-3.5 w-3.5 text-terracotta" />
                    {leadership.inauguration.guestSpeaker}
                  </span>
                </div>
                <p className="mt-3 font-mono text-[10px] text-muted">
                  Lamp-lighting · Guest Lecture · Technical Quiz · Hult Prize Collab
                </p>
              </div>
            </div>
          </DepthLayer>
        </div>
      </div>
    </section>
  );
}
