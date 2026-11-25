import type { Metadata } from "next";
import { projects, getCategories } from "@/lib/data";
import { PageBanner } from "@/components/PageBanner";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Portfolio & Projects — Quintessence Atelier",
  description:
    "Explore our portfolio of completed residential and commercial interior projects, alongside in-progress 3D visualisations and design proposals by Quintessence Atelier.",
};

export default function ProjectsPage() {
  const categories = getCategories();
  const sorted = [...projects].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  return (
    <>
      {/* Top Banner Section */}
      <PageBanner
        currentPage="Projects"
        badge="Curated Portfolio & Visualisations"
        title="Spaces that tell an enduring story"
        description="A curated selection of private residences, commercial environments, and design concepts — blending thoughtful spatial planning, fine craftsmanship, and photorealistic 3D visualisations."
        image="/images/banner-projects.jpg"
        imageAlt="Quintessence Atelier interior architecture and dining design"
        meta={[
          { label: "Typology", value: "Residential, Commercial & 3D Visualisations" },
          { label: "Status", value: "Completed & In Progress" },
          { label: "Philosophy", value: "Spaces. Interiors. Craft." },
        ]}
      />

      {/* Project Grid with Filtering */}
      <section className="py-16 sm:py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="container-wide">
          <ProjectGrid projects={sorted} categories={categories} />
        </div>
      </section>
    </>
  );
}
