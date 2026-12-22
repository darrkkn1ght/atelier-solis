"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { studioConfig } from "@/data/studio";

export function ExhibitionStrip() {
  const projects = studioConfig.projects;
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () =>
    setActiveIdx((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setActiveIdx((i) => (i + 1) % projects.length);

  return (
    <section className="w-full bg-white text-[#171716] py-28 sm:py-40 overflow-hidden">
      {/* Vast White Opening Thesis (Snøhetta Architectural Rhythm) */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="max-w-4xl text-3xl sm:text-5xl md:text-[56px] font-light leading-[1.08] tracking-[-0.03em] text-[#171716]">
            We design monolithic residences and quiet interiors shaped by
            climate, proportion, and permanence.
          </h2>

          {/* Minimal Exhibition Strip Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous exhibition work"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171716]/15 text-[#171716] hover:bg-[#171716] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next exhibition work"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171716]/15 text-[#171716] hover:bg-[#171716] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Variable-Scale Horizontal Exhibition Wall */}
      <div className="mt-16 sm:mt-24 mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          {projects.map((project, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={project.slug}
                onClick={() => setActiveIdx(idx)}
                className={`transition-all duration-700 ease-out cursor-pointer ${
                  isActive
                    ? "md:col-span-6 md:mt-6"
                    : "md:col-span-2 opacity-65 hover:opacity-100"
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#171716] transition-all duration-700 ${
                    isActive ? "aspect-[16/11]" : "aspect-[3/4]"
                  }`}
                >
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                {/* Quiet 2-line architectural caption */}
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <p
                      className={`tracking-[-0.01em] text-[#171716] ${
                        isActive ? "text-lg font-medium" : "text-sm font-normal"
                      }`}
                    >
                      {project.title}
                    </p>
                    <p className="text-xs text-[#787772] mt-0.5">
                      {project.location} · {project.year}
                    </p>
                  </div>
                  {isActive && (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-medium text-[#171716] border-b border-[#171716]/40 pb-0.5 hover:border-[#171716] shrink-0"
                    >
                      View Monograph →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
