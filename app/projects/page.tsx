import type { Metadata } from "next";
import { projects, getCategories } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore our portfolio of residential and commercial interior design projects — from contemporary living spaces to boutique retail environments.",
};

export default function ProjectsPage() {
  const categories = getCategories();
  const sorted = [...projects].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container-wide">
          <Reveal>
            <SectionLabel>Portfolio</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="heading-xl mt-5 max-w-4xl">
              Spaces that tell a story
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-charcoal/60 max-w-xl mt-6 text-lg leading-relaxed">
              A selection of residential and commercial projects — each one a
              unique response to the people and places that inspired it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Project Grid with Filtering */}
      <section className="pb-24 lg:pb-36">
        <div className="container-wide">
          <ProjectGrid projects={sorted} categories={categories} />
        </div>
      </section>
    </>
  );
}
