import { TopBar } from "./components/TopBar";
import { HeroStack } from "./components/HeroStack";
import { KineticPortfolioSection } from "./components/KineticPortfolioSection";
import { DomainGrid } from "./components/DomainGrid";
import { HighlightCards } from "./components/HighlightCards";
import { InteractiveManifesto } from "./components/InteractiveManifesto";
import { EsportsAndFaq } from "./components/EsportsAndFaq";
import { LiveClockSection } from "./components/LiveClockSection";
import { PaletteFooter } from "./components/PaletteFooter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <TopBar />
      <main className="flex-1">
        <HeroStack />
        <KineticPortfolioSection />
        <DomainGrid />
        <HighlightCards />
        <InteractiveManifesto />
        <EsportsAndFaq />
        <LiveClockSection />
      </main>
      <PaletteFooter />
    </div>
  );
}
