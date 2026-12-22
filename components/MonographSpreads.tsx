"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { studioConfig } from "@/data/studio";

gsap.registerPlugin(ScrollTrigger);

export function MonographSpreads() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const plates = gsap.utils.toArray<HTMLElement>(".monograph-plate-img");
      plates.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F1F0EC] text-[#171716] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Subtle Swiss Hairline Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#171716]/12 pb-6 mb-16 sm:mb-24">
          <p className="text-xs font-medium text-[#787772]">Selected Works</p>
          <Link
            href="/projects"
            className="text-xs font-medium text-[#171716] border-b border-[#171716]/30 pb-0.5 hover:border-[#171716] w-fit"
          >
            Complete Architectural Register ({studioConfig.projects.length}) →
          </Link>
        </div>

        {/* John Pawson Monograph Single-Plate Spreads */}
        <div className="divide-y divide-[#171716]/12">
          {studioConfig.projects.map((project) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-16 sm:py-24 first:pt-0 items-start"
            >
              {/* Quiet Left Margin Metadata (35%) */}
              <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col justify-between space-y-6">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#787772]">
                    {project.index} / {project.typology}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#171716]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#787772]">
                    {project.location} · {project.year} · {project.area}
                  </p>
                </div>

                <p className="max-w-xs text-sm leading-relaxed text-[#787772]">
                  {project.summary}
                </p>

                <div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-block text-xs font-medium text-[#171716] border-b border-[#171716]/35 pb-0.5 hover:border-[#171716] transition-colors"
                  >
                    Read Monograph →
                  </Link>
                </div>
              </div>

              {/* Monumental Uncropped Right Architectural Plate (65%) */}
              <div className="lg:col-span-8">
                <Link
                  href={`/projects/${project.slug}`}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#171716]"
                >
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="monograph-plate-img h-full w-full object-cover will-change-transform"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
