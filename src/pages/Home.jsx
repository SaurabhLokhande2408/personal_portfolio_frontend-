import { lazy, Suspense, useEffect } from 'react';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { ScrollRibbon } from '../components/animations/ScrollRibbon';
import { DimensionStage } from '../components/animations/DimensionStage';
import { PortalGate } from '../components/animations/PortalGate';
import { DIMENSION_MAP } from '../components/animations/dimensions';
import { getNetworkQualitySnapshot } from '../hooks/useNetworkQuality';

// Keep Hero + About eager for instant LCP; code-split all below-the-fold dimensions
const importJourney = () =>
  import('../components/sections/Journey').then((m) => ({ default: m.Journey }));
const importTechStack = () =>
  import('../components/sections/TechStack').then((m) => ({ default: m.TechStack }));
const importProjects = () =>
  import('../components/sections/Projects').then((m) => ({ default: m.Projects }));
const importEngineering = () =>
  import('../components/sections/Engineering').then((m) => ({ default: m.Engineering }));
const importLeadership = () =>
  import('../components/sections/Leadership').then((m) => ({ default: m.Leadership }));
const importAchievements = () =>
  import('../components/sections/Achievements').then((m) => ({ default: m.Achievements }));
const importCodingActivity = () =>
  import('../components/sections/CodingActivity').then((m) => ({ default: m.CodingActivity }));
const importGitHubRepos = () =>
  import('../components/sections/GitHubRepos').then((m) => ({ default: m.GitHubRepos }));
const importCertifications = () =>
  import('../components/sections/Certifications').then((m) => ({ default: m.Certifications }));
const importLearning = () =>
  import('../components/sections/Learning').then((m) => ({ default: m.Learning }));
const importContact = () =>
  import('../components/sections/Contact').then((m) => ({ default: m.Contact }));

const Journey = lazy(importJourney);
const TechStack = lazy(importTechStack);
const Projects = lazy(importProjects);
const Engineering = lazy(importEngineering);
const Leadership = lazy(importLeadership);
const Achievements = lazy(importAchievements);
const CodingActivity = lazy(importCodingActivity);
const GitHubRepos = lazy(importGitHubRepos);
const Certifications = lazy(importCertifications);
const Learning = lazy(importLearning);
const Contact = lazy(importContact);

function SectionSkeleton({ heightClass = 'min-h-[420px]', label = 'Loading chapter' }) {
  return (
    <div
      className={`chapter-shell ${heightClass} flex items-center justify-center`}
      aria-busy="true"
      aria-label={label}
    >
      <div className="w-full max-w-4xl rounded-2xl border-2 border-dashed border-ink/20 bg-paper/45 p-8 space-y-4">
        <div className="h-4 w-32 rounded-full bg-ink/10 animate-pulse" />
        <div className="h-9 w-2/3 rounded-xl bg-ink/10 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="h-28 rounded-xl bg-ink/5 animate-pulse" />
          <div className="h-28 rounded-xl bg-ink/5 animate-pulse" />
          <div className="h-28 rounded-xl bg-ink/5 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

function Gate({ id }) {
  const d = DIMENSION_MAP[id];
  return <PortalGate variant={d.world} label={d.gateLabel} code={d.code} accent={d.accent} />;
}

export function Home() {
  useEffect(() => {
    if (getNetworkQualitySnapshot().isSlow) return undefined;
    const warm = () => {
      importJourney();
      importTechStack();
      importProjects();
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warm, { timeout: 2200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(warm, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <DimensionStage dimension="hero">
        <Hero />
      </DimensionStage>

      <ScrollRibbon
        items={[
          'Python & FastAPI',
          'Machine Learning',
          'Full-Stack Systems',
          'Agentic AI',
          'PostgreSQL',
          'Cloud Fundamentals',
        ]}
      />

      <Gate id="about" />
      <DimensionStage dimension="about">
        <About />
      </DimensionStage>

      <Gate id="journey" />
      <DimensionStage dimension="journey">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[540px]" label="Loading journey" />}>
          <Journey />
        </Suspense>
      </DimensionStage>

      <Gate id="stack" />
      <DimensionStage dimension="stack">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[520px]" label="Loading tech stack" />}>
          <TechStack />
        </Suspense>
      </DimensionStage>

      <Gate id="projects" />
      <DimensionStage dimension="projects">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[640px]" label="Loading projects" />}>
          <Projects />
        </Suspense>
      </DimensionStage>

      <ScrollRibbon
        reverse
        items={[
          'MEOW Workbench',
          'ARGUS · Hult Prize 2nd',
          'Gringotts API',
          'Ford Price ML',
          'P.E.P.P.E.R.',
          'AWS SBG Lead',
        ]}
      />

      <Gate id="engineering" />
      <DimensionStage dimension="engineering">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[520px]" label="Loading engineering" />}>
          <Engineering />
        </Suspense>
      </DimensionStage>

      <Gate id="leadership" />
      <DimensionStage dimension="leadership">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[480px]" label="Loading leadership" />}>
          <Leadership />
        </Suspense>
      </DimensionStage>

      <Gate id="achievements" />
      <DimensionStage dimension="achievements">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[220px]" label="Loading achievements" />}>
          <Achievements />
        </Suspense>
      </DimensionStage>

      <Gate id="activity" />
      <DimensionStage dimension="activity">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[420px]" label="Loading coding activity" />}>
          <CodingActivity />
        </Suspense>
      </DimensionStage>

      <Gate id="repos" />
      <DimensionStage dimension="repos">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[460px]" label="Loading GitHub repos" />}>
          <GitHubRepos />
        </Suspense>
      </DimensionStage>

      <Gate id="certifications" />
      <DimensionStage dimension="certifications">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[360px]" label="Loading certifications" />}>
          <Certifications />
        </Suspense>
      </DimensionStage>

      <Gate id="learning" />
      <DimensionStage dimension="learning">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[460px]" label="Loading learning" />}>
          <Learning />
        </Suspense>
      </DimensionStage>

      <Gate id="contact" />
      <DimensionStage dimension="contact">
        <Suspense fallback={<SectionSkeleton heightClass="min-h-[520px]" label="Loading contact" />}>
          <Contact />
        </Suspense>
      </DimensionStage>
    </>
  );
}
