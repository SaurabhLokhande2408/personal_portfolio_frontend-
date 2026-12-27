import { useState } from 'react';
import { learningTopics } from '../../data/technologies';
import { SectionHeading } from '../common/SectionHeading';
import { GargantuaBlackHole } from '../illustrations/GargantuaBlackHole';
import { DepthLayer } from '../animations/DepthElement';
import { TiltStage3D } from '../ui/TiltStage3D';

const COLORS = {
  Foundations: 'bg-mustard/35',
  Models: 'bg-terracotta/20',
  Systems: 'bg-sage/30',
  Engineering: 'bg-paper',
};

export function Learning() {
  const [selectedId, setSelectedId] = useState(learningTopics[0].id);
  const active = learningTopics.find((t) => t.id === selectedId) || learningTopics[0];

  return (
    <section id="learning" className="relative bg-linen/70 border-y-[1.5px] border-ink/15">
      <div className="chapter-shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <SectionHeading
            index="10"
            eyebrow="What's Next?"
            title="Always in progress."
            underlineColor="#D6B36A"
          />
          <p className="lg:mb-10 max-w-md rounded-xl border-[1.75px] border-ink bg-paper px-4 py-2.5 text-sm text-charcoal shadow-ink-sm">
            <strong className="font-serif text-ink">{active.title}:</strong> {active.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-center">
          <DepthLayer mode="orbit" offset={24} className="xl:col-span-5">
            <GargantuaBlackHole />
          </DepthLayer>

          <DepthLayer mode="column" offset={32} className="xl:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {learningTopics.map((topic, idx) => {
              const picked = topic.id === selectedId;
              return (
                <TiltStage3D key={topic.id} maxTilt={7}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(topic.id)}
                    onMouseEnter={() => setSelectedId(topic.id)}
                    className={`h-full w-full rounded-2xl border-2 p-4 text-left transition ${
                      COLORS[topic.cluster] || 'bg-paper'
                    } ${
                      picked ? 'border-ink shadow-ink -translate-y-1' : 'border-ink/40 hover:border-ink'
                    } ${idx % 2 === 0 ? '-rotate-[0.8deg]' : 'rotate-[0.8deg]'} hover:rotate-0`}
                  >
                    <p className="font-mono text-[9.5px] uppercase tracking-wider text-brown">
                      {topic.cluster}
                    </p>
                    <p className="mt-1.5 font-serif text-base font-semibold text-ink leading-snug">
                      {topic.title}
                    </p>
                  </button>
                </TiltStage3D>
              );
            })}
            </div>
          </DepthLayer>
        </div>
      </div>
    </section>
  );
}
