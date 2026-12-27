import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { personal } from '../../data/personal';
import { Button } from '../ui/Button';
import { ScrollParallax } from '../animations/ScrollParallax';
import { HeroIllustration } from '../illustrations/HeroIllustration';
import { SparkDoodle } from '../illustrations/Doodles';

export function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full pt-24 pb-12 sm:pt-28 flex items-center overflow-x-clip"
    >
      <div className="mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-8 sm:gap-10 px-4 sm:px-8 md:pr-14 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pr-16 xl:px-16">
        {/* Left: Bold Editorial Statement (minimal text) */}
        <div className="lg:col-span-5 xl:col-span-5 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-3.5 py-1 shadow-ink-sm"
          >
            <SparkDoodle className="h-4 w-4" color="#D6B36A" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
              CS Engineer · AI &amp; Full-Stack
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-serif text-[2.85rem] sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-semibold tracking-[-0.035em] text-ink leading-[0.98]"
          >
            Hey, I&rsquo;m
            <br />
            <span className="highlight-mustard italic font-medium">Saurabh.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-5 max-w-md text-lg sm:text-xl text-charcoal leading-snug"
          >
            I build <strong className="text-ink">AI systems, ML tools &amp; full-stack products</strong> — one better iteration at a time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Button onClick={() => scrollTo('projects')}>
              Explore My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary" onClick={() => scrollTo('journey')}>
              My Journey
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            {[
              ['Pune, India', 'B.Tech CSE'],
              ['13 Projects', 'ML · AI · Web'],
              ['8 Hackathons', '3 Pitch Events'],
            ].map(([top, sub]) => (
              <div
                key={top}
                className="rounded-xl border-[1.75px] border-ink bg-paper px-3.5 py-2 shadow-[2.5px_2.5px_0_rgba(36,35,33,0.2)]"
              >
                <p className="font-mono text-xs font-semibold text-ink">{top}</p>
                <p className="font-mono text-[10px] text-muted">{sub}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Oversized Scroll-Parallax Layered Diorama */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-7 xl:col-span-7 relative"
        >
          <div className="relative mx-auto w-full max-w-[720px] py-4">
            {/* Clean centered back paper plate — zero awkward overhang! */}
            <div
              className="pointer-events-none absolute inset-x-3 inset-y-6 rounded-[2.4rem] border-2 border-ink/25 bg-mustard/20 -rotate-[1.8deg]"
              aria-hidden="true"
            />

            {/* Main illustration plate gliding subtly on scroll */}
            <ScrollParallax offset={18} rotate={0.6}>
              <div className="relative rounded-[2.25rem] border-2 border-ink bg-paper p-3 sm:p-6 shadow-ink-lg">
                <HeroIllustration />
              </div>
            </ScrollParallax>

            {/* Floating ambient sticker badges moving at independent scroll speeds */}
            <ScrollParallax offset={34} className="pointer-events-none absolute -top-1 left-6 hidden sm:block">
              <div className="animate-gentle-bob flex items-center gap-2 rounded-full border-2 border-ink bg-sage px-3.5 py-1.5 shadow-ink-sm">
                <span className="h-2 w-2 rounded-full bg-[#FFFDF9] border border-[#242321]" />
                <span className="font-mono text-[11px] font-semibold text-[#1A1815]">AI / ML</span>
              </div>
            </ScrollParallax>

            <ScrollParallax offset={28} className="pointer-events-none absolute top-14 right-0 sm:right-2 hidden sm:block">
              <div className="animate-sketch-float rounded-xl border-2 border-ink bg-terracotta px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#FFFDF9] shadow-ink-sm rotate-3">
                Full-Stack
              </div>
            </ScrollParallax>

            <ScrollParallax offset={38} className="pointer-events-none absolute -bottom-2 right-8 hidden sm:block">
              <div className="rounded-xl border-2 border-ink bg-mustard px-3.5 py-1.5 font-hand text-xl font-bold text-[#242321] shadow-ink-sm -rotate-2">
                always building
              </div>
            </ScrollParallax>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo('about')}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden sm:inline-flex flex-col items-center gap-0.5 font-hand text-xl text-brown transition hover:text-terracotta"
        aria-label="Scroll to chapter 01"
      >
        <span>scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
}
