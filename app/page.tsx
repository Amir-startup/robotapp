import { AmbientEffects } from "./components/AmbientEffects";
import { TopBar } from "./components/TopBar";
import { HeroStack } from "./components/HeroStack";
import { KineticPortfolioSection } from "./components/KineticPortfolioSection";
import { DomainGrid } from "./components/DomainGrid";
import { InteractiveLabSection } from "./components/InteractiveLabSection";
import { HighlightCards } from "./components/HighlightCards";
import { TimelineRibbon } from "./components/TimelineRibbon";
import { InteractiveManifesto } from "./components/InteractiveManifesto";
import { EsportsAndFaq } from "./components/EsportsAndFaq";
import { LiveClockSection } from "./components/LiveClockSection";
import { PaletteFooter } from "./components/PaletteFooter";
import { FloatingDock } from "./components/FloatingDock";
import { RevealOnScroll } from "./components/RevealOnScroll";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <AmbientEffects />
      <TopBar />
      <main className="flex-1">
        <HeroStack />
        <RevealOnScroll>
          <KineticPortfolioSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <DomainGrid />
        </RevealOnScroll>
        <RevealOnScroll>
          <InteractiveLabSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <HighlightCards />
        </RevealOnScroll>
        <RevealOnScroll>
          <TimelineRibbon />
        </RevealOnScroll>
        <RevealOnScroll>
          <InteractiveManifesto />
        </RevealOnScroll>
        <RevealOnScroll>
          <EsportsAndFaq />
        </RevealOnScroll>
        <RevealOnScroll>
          <LiveClockSection />
        </RevealOnScroll>
      </main>
      <PaletteFooter />
      <FloatingDock />
    </div>
  );
}
