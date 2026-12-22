import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { studioConfig } from "@/data/studio";

const RECOGNITION = [
  { year: "2026", title: "Architectural Digest AD100 Honoree", place: "Global" },
  { year: "2025", title: "RIBA International Prize — Shortlist", place: "London" },
  { year: "2025", title: "Wallpaper* Design Awards — Best Private House", place: "Ikoyi" },
  { year: "2024", title: "Dezeen Awards — Residential Architecture", place: "Lisbon" },
];

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-[#F4F1EA] text-[#141413] pt-36 pb-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B4532A]">
            The Practice · Founded {studioConfig.founded}
          </p>
          <h1 className="font-serif-arch mt-4 text-5xl sm:text-7xl font-normal leading-[0.98]">
            Architecture as{" "}
            <span className="italic text-[#B4532A]">quiet permanence.</span>
          </h1>
          <p className="mt-8 text-base sm:text-xl leading-relaxed text-[#666159]">
            {studioConfig.subline} We accept a limited number of private
            commissions each year so every principal remains personally involved
            from land study to custom furniture fabrication.
          </p>
        </div>

        {/* Full-Width Architectural Staircase Plate */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-[#141413]">
            <img
              src="/images/loft-kensington.jpg"
              alt="Atelier Solis Interior Study"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 aspect-[4/4.5] overflow-hidden bg-[#141413]">
            <img
              src="/images/staircase-detail.jpg"
              alt="Sculptural Travertine Staircase"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Recognition & Press */}
        <div className="mt-24 border-t border-[#141413]/12 pt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B4532A]">
            Recognition &amp; Monographs
          </p>
          <div className="mt-8 divide-y divide-[#141413]/12 border-y border-[#141413]/12">
            {RECOGNITION.map((item) => (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-6"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B4532A]">
                  {item.year}
                </span>
                <span className="font-serif-arch text-2xl text-[#141413] sm:flex-1 sm:px-10">
                  {item.title}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#666159]">
                  {item.place}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Global Studios */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10">
          {studioConfig.offices.map((office) => (
            <div
              key={office.city}
              className="border border-[#141413]/12 bg-[#E8E3D8]/50 p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B4532A]">
                {office.region}
              </p>
              <h2 className="font-serif-arch mt-2 text-3xl text-[#141413]">
                {office.city} Studio
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#666159]">
                {office.address}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#141413] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA] hover:bg-[#B4532A] transition-colors"
          >
            Schedule a Private Consultation
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
