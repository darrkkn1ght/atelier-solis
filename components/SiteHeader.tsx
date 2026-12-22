"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { studioConfig } from "@/data/studio";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsExpanded, setProjectsExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-500 ${
        overHero
          ? "bg-transparent text-white"
          : "bg-[#F1F0EC]/92 text-[#171716] border-b border-[#171716]/10 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-10">
        {/* Left Wordmark */}
        <Link
          href="/"
          className="text-base sm:text-lg font-medium tracking-[-0.02em]"
        >
          {studioConfig.name}
        </Link>

        {/* Center Single-Baseline Nav with John Pawson Inline Expansion */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-normal tracking-[0.01em]">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setProjectsExpanded((v) => !v)}
              className="cursor-pointer opacity-85 hover:opacity-100 transition-opacity"
            >
              Projects
            </button>
            {projectsExpanded && (
              <div className="flex items-center gap-5 text-[12px] opacity-75 border-l border-current/25 pl-5">
                <Link
                  href="/projects"
                  onClick={() => setProjectsExpanded(false)}
                  className="hover:opacity-100"
                >
                  All Works
                </Link>
                <Link
                  href="/projects/ikoyi-monolith-house"
                  onClick={() => setProjectsExpanded(false)}
                  className="hover:opacity-100"
                >
                  Residences
                </Link>
                <Link
                  href="/projects/comporta-cliff-pavilion"
                  onClick={() => setProjectsExpanded(false)}
                  className="hover:opacity-100"
                >
                  Hospitality
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className="opacity-80 hover:opacity-100 transition-opacity"
          >
            Archive
          </Link>
          <Link
            href="/studio"
            className="opacity-80 hover:opacity-100 transition-opacity"
          >
            Practice
          </Link>
        </nav>

        {/* Right Contact Link (PDA warm stone pill over hero / crisp graphite on paper) */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className={`hidden sm:inline-flex items-center px-4 py-2 text-[12px] font-medium transition-colors rounded-full ${
              overHero
                ? "bg-[#F2F0EB] text-[#171716] hover:bg-white"
                : "bg-[#171716] text-[#F1F0EC] hover:bg-[#333330]"
            }`}
          >
            Contact us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#171716]/10 bg-[#F1F0EC] text-[#171716] px-6 py-8 md:hidden">
          <nav className="flex flex-col gap-5 text-2xl font-light tracking-[-0.02em]">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link href="/projects" onClick={() => setMobileOpen(false)}>
              Projects &amp; Archive
            </Link>
            <Link href="/studio" onClick={() => setMobileOpen(false)}>
              Practice
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
