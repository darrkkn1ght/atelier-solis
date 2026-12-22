"use client";

import { useState } from "react";
import Link from "next/link";

const DISCIPLINES = [
  {
    name: "Private Residences",
    scope:
      "Bespoke monolithic houses engineered for climate, natural cross-ventilation, and enduring stone & concrete craft.",
    example: "Ikoyi Monolith House · Abuja Courtyard Sanctuary",
  },
  {
    name: "Spatial Interiors",
    scope:
      "Serene architectural interiors uniting honed travertine, smoked European oak, custom bronze joinery, and daylight choreography.",
    example: "Kensington Limestone Loft",
  },
  {
    name: "Boutique Hospitality",
    scope:
      "Intimate coastal pavilions, private clubs, and sanctuary retreats calibrated for stillness and horizon sightlines.",
    example: "Comporta Cliff Pavilion",
  },
  {
    name: "Masterplanning & Landscape",
    scope:
      "Site solar orientation, basalt water courts, shaded colonnades, and indigenous coastal & equatorial gardens.",
    example: "Lagos · Lisbon · London Commissions",
  },
];

export function DisciplinesIndex() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <>
      {/* Snøhetta Asymmetric 33% / 67% Hairline Disciplines Index */}
      <section className="w-full bg-white text-[#171716] py-28 sm:py-40">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#787772]">Disciplines</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#787772]">
                Every commission is led directly by our principals from initial
                land &amp; solar analysis through custom joinery handover.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#171716]/12 border-y border-[#171716]/12">
              {DISCIPLINES.map((d, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => setOpenIndex(idx)}
                    className="w-full py-7 sm:py-9 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline justify-between gap-6">
                      <h3
                        className={`text-3xl sm:text-5xl font-light tracking-[-0.03em] transition-colors ${
                          isOpen
                            ? "text-[#171716]"
                            : "text-[#787772] group-hover:text-[#171716]"
                        }`}
                      >
                        {d.name}
                      </h3>
                      <span className="text-xs text-[#787772]">
                        0{idx + 1}
                      </span>
                    </div>

                    {isOpen && (
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 text-sm">
                        <p className="sm:col-span-8 leading-relaxed text-[#787772]">
                          {d.scope}
                        </p>
                        <p className="sm:col-span-4 sm:text-right text-xs font-medium text-[#171716]">
                          {d.example}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Olson Kundig 100vh Full-Bleed Architectural Closing Vignette */}
      <section className="relative h-[88vh] min-h-[580px] w-full overflow-hidden bg-[#171716] text-white">
        <img
          src="/images/pavilion-comporta.jpg"
          alt="Comporta Cliff Pavilion at Dusk"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 sm:px-10 pb-14 sm:pb-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-light leading-[1.1] tracking-[-0.025em] text-white">
              Architecture begins with a quiet conversation about site, light,
              and permanence.
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-8 text-sm">
              <Link
                href="/contact"
                className="text-white border-b border-white/60 pb-1 hover:border-white transition-colors"
              >
                Begin a private commission →
              </Link>
              <Link
                href="/studio"
                className="text-white/75 hover:text-white transition-colors"
              >
                About our practice
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
