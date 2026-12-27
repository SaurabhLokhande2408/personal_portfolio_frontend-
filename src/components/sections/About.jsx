import { education } from '../../data/education';
import { personal } from '../../data/personal';
import { SectionHeading } from '../common/SectionHeading';
import { ScrollParallax } from '../animations/ScrollParallax';
import { DepthLayer } from '../animations/DepthElement';
import { AboutIllustration } from '../illustrations/AboutIllustration';
import { Reveal } from '../animations/Reveal';

export function About() {
  const edu = education[0];

  return (
    <section id="about" className="relative">
      <div className="chapter-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          {/* Left: Converges inward on entry & parts subtly on exit like opening a mirror folio */}
          <DepthLayer mode="splitLeft" offset={38} className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Beyond the code."
              underlineColor="#A65E4F"
            />

            <Reveal>
              <p className="font-serif text-2xl sm:text-3xl text-ink leading-[1.3]">
                I care about how systems work <span className="highlight-sage italic">underneath</span> — from data and models to APIs, databases, and clean products.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personal.focusAreas.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border-[1.75px] border-ink/85 bg-ivory p-4 shadow-[3px_3px_0_rgba(36,35,33,0.16)]"
                  >
                    <h3 className="font-serif text-lg font-semibold text-ink">{item.label}</h3>
                    <p className="mt-1 text-xs text-muted leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Compact sticky quote strip */}
            <Reveal delay={0.14}>
              <p className="mt-8 border-l-4 border-terracotta pl-4 font-hand text-2xl sm:text-[1.7rem] text-brown leading-snug">
                &ldquo;Continuous improvement means learning, building, evaluating, and getting a little better every iteration.&rdquo;
              </p>
            </Reveal>
          </DepthLayer>

          {/* Right: Counter-parts gently from the opposite side */}
          <DepthLayer mode="splitRight" offset={42} className="lg:col-span-6 relative">
            <ScrollParallax offset={28} rotate={1.2}>
              <div className="relative paper-card sketch-plate p-5 sm:p-7">
                <div className="tape-strip -top-3 left-10" aria-hidden="true" />
                <AboutIllustration />
              </div>
            </ScrollParallax>

            {/* Floating Academic Badge gliding at its own scroll speed */}
            <ScrollParallax
              offset={44}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6"
            >
              <div className="paper-card bg-mustard px-5 py-3.5 sm:max-w-[260px] -rotate-1 text-[#1A1815]">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#5D4037]">
                  {edu.university.split(' (')[1]?.replace(')', '') || 'SPPU'} · {edu.currentLevel}
                </p>
                <p className="font-serif text-lg font-semibold text-[#1A1815] leading-tight">
                  B.Tech CSE · RMDSTIC
                </p>
                <p className="mt-1 font-mono text-xs font-bold text-[#7F392A]">
                  CGPA: {edu.academicMetrics[0].value}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[#5D4037]">
                  Sem 1: 9.14 · Sem 2: 8.00
                </p>
              </div>
            </ScrollParallax>
          </DepthLayer>
        </div>
      </div>
    </section>
  );
}
