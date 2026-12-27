import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { ScrollProgress } from '../components/common/ScrollProgress';
import { SpiderManScroll } from '../components/common/SuperheroAccents';
import { IronManCursor } from '../components/common/IronManCursor';
import { DimensionWorldCanvas } from '../components/animations/DimensionWorldCanvas';
import { SketchDefs } from '../components/illustrations/SketchDefs';

export function MainLayout({ children }) {
  return (
    <div className="relative min-h-screen bg-ivory text-ink flex flex-col">
      <DimensionWorldCanvas />
      <SketchDefs />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:border-2 focus:border-ink focus:bg-mustard focus:px-4 focus:py-2 focus:text-[#1A1815] focus:font-semibold"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <SpiderManScroll />
      <IronManCursor />
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
