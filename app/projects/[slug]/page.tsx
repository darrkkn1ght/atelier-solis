import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { studioConfig, getProjectBySlug } from "@/data/studio";

export function generateStaticParams() {
  return studioConfig.projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectMonographPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = studioConfig.projects.findIndex((p) => p.slug === slug);
  const nextProject =
    studioConfig.projects[(currentIndex + 1) % studioConfig.projects.length];

  return (
    <main className="min-h-screen bg-[#F4F1EA] text-[#141413] pt-28 pb-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Top Breadcrumb */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#666159] hover:text-[#B4532A] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Archive
        </Link>

        {/* Monograph Title */}
        <div className="mt-8 pb-12 border-b border-[#141413]/12">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B4532A]">
            Monograph {project.index} · {project.typology} · {project.year}
          </p>
          <h1 className="font-serif-arch mt-4 text-4xl sm:text-6xl md:text-7xl font-normal leading-[0.98]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#666159]">
            {project.summary}
          </p>
        </div>

        {/* Full-Bleed Hero Architectural Plate */}
        <div className="mt-12 aspect-[16/9] w-full overflow-hidden bg-[#141413]">
          <img
            src={project.heroImage}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Architectural Specs Strip */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-8 border-y border-[#141413]/12 py-8">
          {project.highlights.map((h) => (
            <div key={h.label}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#666159]">
                {h.label}
              </p>
              <p className="font-serif-arch mt-1.5 text-xl sm:text-2xl text-[#141413]">
                {h.value}
              </p>
            </div>
          ))}
        </div>

        {/* Narrative & Material Specification */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg leading-relaxed text-[#141413]/85">
            {project.narrative.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <aside className="lg:col-span-5 bg-[#E8E3D8] p-8 sm:p-10 h-fit">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B4532A]">
              Material Specification
            </p>
            <ul className="mt-5 divide-y divide-[#141413]/12">
              {project.materials.map((mat) => (
                <li
                  key={mat}
                  className="py-3.5 font-serif-arch text-xl text-[#141413]"
                >
                  {mat}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-[#141413]/12 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#666159]">
                Lead Architect
              </p>
              <p className="mt-1 text-sm font-semibold text-[#141413]">
                {project.leadArchitect}
              </p>
            </div>
          </aside>
        </div>

        {/* Spatial Gallery Plates */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          {project.galleryImages.slice(1).map((img, i) => (
            <div
              key={i}
              className="aspect-[16/11] w-full overflow-hidden bg-[#141413]"
            >
              <img
                src={img}
                alt={`${project.title} interior study ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Next Commission Navigation */}
        <div className="mt-24 border-t border-[#141413]/15 pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#666159]">
              Next Monograph
            </p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="font-serif-arch mt-2 inline-flex items-center gap-3 text-3xl sm:text-5xl text-[#141413] hover:text-[#B4532A] transition-colors"
            >
              {nextProject.title}
              <ArrowRight className="h-7 w-7 text-[#B4532A]" />
            </Link>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-[#141413] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA] hover:bg-[#B4532A] transition-colors"
          >
            Inquire About a Similar Site
          </Link>
        </div>
      </div>
    </main>
  );
}
