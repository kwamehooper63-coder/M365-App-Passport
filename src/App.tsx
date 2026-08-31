import { Anatomy } from "./components/Anatomy";
import { Architecture } from "./components/Architecture";
import { Footer, TopBar } from "./components/Chrome";
import { Concept } from "./components/Concept";
import { Hero } from "./components/Hero";
import { Kpis } from "./components/Kpis";
import { Monetization } from "./components/Monetization";
import { Plan } from "./components/Plan";
import { Registry } from "./components/Registry";
import { RisksGtm } from "./components/RisksGtm";
import { Scope } from "./components/Scope";
import { Ticker } from "./components/Ticker";

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="noise" aria-hidden />
      <TopBar />
      <main>
        <Hero />
        <Ticker />
        <Concept />
        <Anatomy />
        <Registry />
        <Scope />
        <Architecture />
        <Monetization />
        <Plan />
        <Kpis />
        <RisksGtm />
      </main>
      <Footer />
    </div>
  );
}
