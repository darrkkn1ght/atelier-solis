"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HERO_PLATES = [
  {
    id: "ikoyi",
    image: "/images/villa-ikoyi.jpg",
    title: "Ikoyi Monolith House",
    location: "Lagos",
    thesis: "Carve equatorial daylight into quiet monolithic stone.",
  },
  {
    id: "comporta",
    image: "/images/pavilion-comporta.jpg",
    title: "Comporta Cliff Pavilion",
    location: "Portugal",
    thesis: "Build low to the horizon; let water and dusk complete the room.",
  },
  {
    id: "kensington",
    image: "/images/loft-kensington.jpg",
    title: "Kensington Limestone Loft",
    location: "London",
    thesis: "Strip away ornament until only proportion and material remain.",
  },
];

export function FacadeHero() {
  const [active, setActive] = useState(0);
  const current = HERO_PLATES[active];

  return (
    <section className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#171716] text-white">
      {/* Full-bleed 100vh Architectural Facade Crossfade */}
      <AnimatePresence mode="wait">
        <motion.img
          key={current.id}
          src={current.image}
          alt={current.title}
          initial={{ opacity: 0.25, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Subtle architectural gradient for crisp text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/60" />

      {/* Mid-Viewport Spaced Structural Datum Masthead — Monumental Bodoni Moda */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="font-arch-display grid grid-cols-2 sm:grid-cols-4 gap-4 items-baseline text-white text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-normal tracking-[-0.02em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          <span>Atelier</span>
          <span className="italic text-right sm:text-center">Solis</span>
          <span className="hidden sm:block sm:text-center">Architecture</span>
          <span className="hidden sm:block text-right text-xl md:text-2xl lg:text-[26px] tracking-[0.06em] uppercase opacity-90">
            Lagos · London
          </span>
        </div>
      </div>

      {/* Bottom Bar: Circular Facade Scrubbers (Left) + Architectural Thesis (Right) */}
      <div className="absolute inset-x-0 bottom-0 z-30 mx-auto max-w-[1440px] px-5 sm:px-10 pb-8 sm:pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          {/* 3 Overlapping Circular Architectural Thumbnails */}
          <div className="flex items-center gap-4">
            <div className="flex items-center -space-x-2.5">
              {HERO_PLATES.map((plate, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`View ${plate.title}`}
                    className={`relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-full border-2 transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "z-20 scale-110 border-white shadow-lg"
                        : "z-10 border-white/40 opacity-75 hover:opacity-100 hover:scale-105"
                    }`}
                  >
                    <img
                      src={plate.image}
                      alt={plate.title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
            <div className="text-xs leading-snug text-white/80">
              <p className="font-medium text-white">{current.title}</p>
              <p className="text-white/65">{current.location}</p>
            </div>
          </div>

          {/* Right Architectural Thesis Statement */}
          <div className="max-w-md sm:text-right">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className="font-arch-display italic text-2xl sm:text-3xl md:text-[34px] font-normal leading-[1.15] tracking-[-0.015em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)]"
              >
                {current.thesis}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
