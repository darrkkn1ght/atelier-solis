import Link from "next/link";
import { studioConfig } from "@/data/studio";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#171716]/12 bg-[#F1F0EC] text-[#171716]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#171716]/12">
          <div className="md:col-span-4">
            <p className="text-lg font-medium tracking-[-0.02em]">
              {studioConfig.name}
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#787772]">
              Architecture &amp; Spatial Interiors — Lagos, Lisbon, London.
              Established {studioConfig.founded}.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-xs">
            {studioConfig.offices.map((office) => (
              <div key={office.city}>
                <p className="font-medium text-[#171716]">{office.city}</p>
                <p className="mt-2 leading-relaxed text-[#787772]">
                  {office.address}
                  <br />
                  {office.region}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#787772]">
          <div className="flex items-center gap-6">
            <Link href="/projects" className="hover:text-[#171716]">
              Projects
            </Link>
            <Link href="/studio" className="hover:text-[#171716]">
              Practice
            </Link>
            <Link href="/contact" className="hover:text-[#171716]">
              Contact
            </Link>
          </div>
          <p>© {new Date().getFullYear()} {studioConfig.name}</p>
        </div>
      </div>
    </footer>
  );
}
