"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { studioConfig, type ProjectTypology } from "@/data/studio";

const FILTERS: ("All" | ProjectTypology)[] = [
  "All",
  "Residences",
  "Interiors",
  "Hospitality",
];

export default function ProjectsArchivePage() {
  const [filter, setFilter] = useState<"All" | ProjectTypology>("All");
  const [view, setView] = useState<"grid" | "index">("grid");

  const projects =
    filter === "All"
      ? studioConfig.projects
      : studioConfig.projects.filter((p) => p.typology === filter);

  return (
    <main className="min-h-screen bg-[#F4F1EA] text-[#141413] pt-36 pb-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="border-b border-[#141413]/12 pb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B4532A]">
            Architectural Archive · 2012—2026
          </p>
          <h1 className="font-serif-arch mt-4 text-5xl sm:text-7xl font-normal leading-[0.98]">
            Selected <span className="italic text-[#B4532A]">Commissions.</span>
          </h1>
        </div>

        {/* Filter & View Switcher Bar */}
        <div className="my-10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`text-xs font-semibold uppercase tracking-[0.2em] pb-1 border-b-2 transition-colors cursor-pointer ${
                  filter === item
                    ? "border-[#B4532A] text-[#141413]"
                    : "border-transparent text-[#666159] hover:text-[#141413]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="inline-flex border border-[#141413]/15 bg-[#E8E3D8]/60 p-1">
            <button
              type="button"
              onClick={() => setView("grid")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer ${
                view === "grid"
                  ? "bg-[#141413] text-[#F4F1EA]"
                  : "text-[#666159] hover:text-[#141413]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Editorial
            </button>
            <button
              type="button"
              onClick={() => setView("index")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer ${
                view === "index"
                  ? "bg-[#141413] text-[#F4F1EA]"
                  : "text-[#666159] hover:text-[#141413]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Index
            </button>
          </div>
        </div>

        {/* Editorial Grid Mode */}
        {view === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group block"
              >
                <div className="aspect-[16/11] w-full overflow-hidden bg-[#141413]">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B4532A]">
                      {project.index} · {project.typology} · {project.location}
                    </p>
                    <h2 className="font-serif-arch mt-1.5 text-3xl text-[#141413] group-hover:text-[#B4532A] transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#666159]">
                      {project.summary}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#666159] shrink-0">
                    {project.area}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Architectural Index List Mode */
          <div className="divide-y divide-[#141413]/12 border-y border-[#141413]/12">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-7 items-center hover:bg-[#E8E3D8]/45 px-4 transition-colors"
              >
                <span className="md:col-span-1 text-xs font-semibold text-[#B4532A]">
                  {project.index}
                </span>
                <span className="md:col-span-4 font-serif-arch text-2xl sm:text-3xl text-[#141413] group-hover:text-[#B4532A] transition-colors">
                  {project.title}
                </span>
                <span className="md:col-span-3 text-sm text-[#666159]">
                  {project.location}
                </span>
                <span className="md:col-span-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#666159]">
                  {project.typology}
                </span>
                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4 text-xs font-semibold text-[#141413]">
                  <span>{project.area}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B4532A]" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
