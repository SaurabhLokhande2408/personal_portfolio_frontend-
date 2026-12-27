import { useEffect, useState } from 'react';
import { Award, ExternalLink, PlusCircle } from 'lucide-react';
import { certifications, certificationSlotsHint } from '../../data/certifications';
import { SectionHeading } from '../common/SectionHeading';
import { TiltStage3D } from '../ui/TiltStage3D';

export function Certifications() {
  const [selected, setSelected] = useState(null);
  const verified = certifications.filter((c) => c.showInUI && !c.placeholder);

  useEffect(() => {
    if (verified.length && !selected) setSelected(verified[0].id);
  }, [verified, selected]);

  return (
    <section id="certifications" className="relative bg-paper/75 border-y-[1.5px] border-ink/15">
      <div className="chapter-shell">
        <SectionHeading
          title="Verified credentials."
          underlineColor="#D6B36A"
        />

        {verified.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verified.map((cert) => (
              <TiltStage3D key={cert.id} maxTilt={6}>
                <article className="paper-card h-full bg-ivory p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-mustard/65 text-[#242321]">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-ink/40 bg-paper px-2.5 py-0.5 font-mono text-[10px] text-brown">
                        {cert.category}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-charcoal">{cert.issuer}</p>
                    <p className="mt-1 font-mono text-[11px] text-muted">{cert.date}</p>
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-terracotta underline decoration-2 underline-offset-4 hover:text-ink"
                    >
                      Verify Credential
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              </TiltStage3D>
            ))}

            {certificationSlotsHint.map((slot) => (
              <div
                key={slot.label}
                className="h-full rounded-2xl border-2 border-dashed border-ink/35 bg-ivory/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-brown">
                    <PlusCircle className="h-4 w-4 text-terracotta" />
                    Open Slot
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                    {slot.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{slot.note}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
