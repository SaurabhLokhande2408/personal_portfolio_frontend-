import { achievementStats } from '../../data/achievements';
import { DepthLayer } from '../animations/DepthElement';
import { TiltStage3D } from '../ui/TiltStage3D';

export function Achievements() {
  const bgs = ['bg-mustard/35', 'bg-sage/30', 'bg-terracotta/20', 'bg-paper'];

  return (
    <section id="achievements" className="relative pb-14 sm:pb-20 overflow-x-clip">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-8 md:pr-14 lg:px-12 lg:pr-16 xl:px-16">
        <div className="border-t-[1.5px] border-dashed border-ink/25 pt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {achievementStats.map((stat, idx) => (
            <DepthLayer key={stat.id} mode="pop" delay={idx * 0.06} className="h-full">
            <TiltStage3D maxTilt={6} className="h-full">
              <div className={`paper-card h-full p-4 sm:p-6 ${bgs[idx % 4]}`}>
                <p className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-none">
                  {stat.value}
                </p>
                <p className="mt-2 sm:mt-3 font-serif text-base sm:text-lg font-semibold text-ink">{stat.label}</p>
              </div>
            </TiltStage3D>
            </DepthLayer>
          ))}
        </div>
      </div>
    </section>
  );
}
