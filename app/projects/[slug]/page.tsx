import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  projects,
  getProjectBySlug,
  getNextProject,
  siteConfig,
} from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  props: ProjectPageProps
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${siteConfig.name}`,
      description: project.description,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function ProjectDetailPage(
  props: ProjectPageProps
) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(slug);

  return (
    <>
      {/* Hero */}
      <section className="pt-28 lg:pt-36">
        <div className="container-wide">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-charcoal/50 hover:text-charcoal transition-colors mb-8"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18"
                />
              </svg>
              All Projects
            </Link>
          </Reveal>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <Reveal>
                <SectionLabel>{project.category}</SectionLabel>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="heading-xl mt-4">{project.title}</h1>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="flex items-center gap-6 text-sm text-charcoal/50">
                {project.status === "ongoing" && (
                  <span className="badge-ongoing">Ongoing</span>
                )}
                {project.status === "completed" && (
                  <span className="text-charcoal/40">Completed</span>
                )}
                {project.location && <span>{project.location}</span>}
                {project.year && <span>{project.year}</span>}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Hero Image */}
        <Reveal className="container-wide">
          <div className="relative aspect-[16/9] lg:aspect-[21/9] rounded-sm overflow-hidden">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              className="object-cover"
              sizes="100vw"
              priority
              quality={90}
            />
          </div>
        </Reveal>
      </section>

      {/* Description */}
      <section className="py-16 lg:py-24">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <p className="text-lg lg:text-xl leading-relaxed text-charcoal/80">
                {project.longDescription || project.description}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.gallery.length > 1 && (
        <section className="pb-24 lg:pb-36">
          <div className="container-wide">
            <StaggerContainer
              staggerDelay={0.1}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6"
            >
              {project.gallery.map((image, i) => (
                <StaggerItem
                  key={i}
                  className={i === 0 ? "md:col-span-2" : ""}
                >
                  <div
                    className={`relative rounded-sm overflow-hidden ${
                      i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes={
                        i === 0
                          ? "(max-width: 768px) 100vw, 100vw"
                          : "(max-width: 768px) 100vw, 50vw"
                      }
                    />
                  </div>
                  {image.caption && (
                    <p className="text-xs text-charcoal/40 mt-2">
                      {image.caption}
                    </p>
                  )}
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* Next Project + CTA */}
      <section className="py-24 lg:py-36 bg-charcoal text-ivory">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Next project */}
            {nextProject && (
              <div>
                <Reveal>
                  <span className="label-sm text-ivory/40 mb-5 block">
                    Next Project
                  </span>
                </Reveal>
                <Reveal delay={0.1}>
                  <Link
                    href={`/projects/${nextProject.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3] img-zoom rounded-sm overflow-hidden mb-4">
                      <Image
                        src={nextProject.coverImage}
                        alt={nextProject.coverAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-all duration-500" />
                    </div>
                    <h3 className="font-display text-2xl text-ivory group-hover:text-bronze transition-colors duration-300">
                      {nextProject.title}
                    </h3>
                    <p className="text-sm text-ivory/40 mt-1">
                      {nextProject.category}
                    </p>
                  </Link>
                </Reveal>
              </div>
            )}

            {/* CTA */}
            <div className="flex flex-col justify-center">
              <Reveal>
                <h2 className="heading-md text-ivory mb-4">
                  Inspired by this project?
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-ivory/50 leading-relaxed mb-8 max-w-md">
                  Every space begins with a conversation. Tell us about your
                  project and let&apos;s explore what&apos;s possible together.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-ivory text-charcoal text-sm tracking-wide hover:bg-white transition-colors duration-300 rounded-full w-fit font-medium"
                >
                  Start Your Project
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
