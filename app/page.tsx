import { FacadeHero } from "@/components/FacadeHero";
import { ExhibitionStrip } from "@/components/ExhibitionStrip";
import { MonographSpreads } from "@/components/MonographSpreads";
import { DisciplinesIndex } from "@/components/DisciplinesIndex";

export default function HomePage() {
  return (
    <main>
      {/* 1. PDA Architecture SOTD: Full-Bleed 100vh Facade + Spaced Datum Masthead + Circular Scrubbers */}
      <FacadeHero />

      {/* 2. Snøhetta: Monumental Opening Thesis + Variable-Scale Horizontal Exhibition Wall */}
      <ExhibitionStrip />

      {/* 3. John Pawson: Printed Monograph Single-Plate Spreads on Warm Limestone */}
      <MonographSpreads />

      {/* 4. Snøhetta Hairline Disciplines Index + Olson Kundig 100vh Full-Bleed Closing Vignette */}
      <DisciplinesIndex />
    </main>
  );
}
