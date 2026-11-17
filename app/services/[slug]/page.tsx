import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  services,
  getServiceBySlug,
  getNextService,
  siteConfig,
  studioBeliefs,
} from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/Reveal";
import { PageBanner } from "@/components/PageBanner";

export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  props: ServicePageProps
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const displayTitle = service.primaryKeyword || service.title;
  const keywords = [
    service.primaryKeyword,
    service.supportingKeyword,
    service.title,
    service.shortTitle,
    siteConfig.name,
  ].filter(Boolean) as string[];

  return {
    title: `${displayTitle} — ${siteConfig.name}`,
    description: service.shortDescription || service.description,
    keywords,
    openGraph: {
      title: `${displayTitle} — ${siteConfig.name}`,
      description: service.shortDescription || service.description,
      images: [{ url: service.image || "/images/service-interior-design.jpg" }],
    },
  };
}

export default async function ServiceDetailPage(props: ServicePageProps) {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const nextService = getNextService(slug);

  return (
    <div className="bg-[#FAF8F5] text-charcoal">
      {/* 1. Page Banner with Breadcrumbs */}
      <PageBanner
        currentPage="Services"
        badge={`Practice ${service.number} • ${service.shortTitle}`}
        title={service.primaryKeyword || service.title}
        description={service.longDescription || service.description}
        image={service.image || "/images/service-interior-design.jpg"}
        imageAlt={`${service.primaryKeyword || service.title} by ${siteConfig.name}`}
        meta={[
          { label: "Discipline", value: service.shortTitle },
          {
            label: service.isPair ? "Supporting Discipline" : "Deliverables",
            value:
              service.isPair && service.supportingKeyword
                ? service.supportingKeyword
                : `${service.deliverables?.length || 4} Core Focus Areas`,
          },
          { label: "Studio Model", value: service.forFirms ? "Clients & Design Firms" : "Tailored Atelier" },
        ]}
      />

      {/* 2. Overview & Architectural Philosophy */}
      <section className="py-20 lg:py-28 border-b border-beige/60">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-[1px] bg-taupe/60 inline-block" />
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                    {service.isPair ? "Supporting Focus & Approach" : "Our Approach"}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-normal tracking-tight leading-[1.14]">
                  {service.supportingKeyword || service.shortDescription || service.description}
                </h2>
              </Reveal>

              {service.isPair && service.supportingKeyword && (
                <Reveal delay={0.14}>
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F5F2EC] border border-beige/90 text-xs font-mono text-charcoal/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-bronze" />
                    <span className="text-taupe uppercase text-[10px] tracking-widest font-sans font-medium">Supporting Keyword:</span>
                    <span className="font-medium text-charcoal">{service.supportingKeyword}</span>
                  </div>
                </Reveal>
              )}

              <Reveal delay={0.18}>
                <p className="text-charcoal/75 text-base sm:text-lg leading-relaxed font-normal">
                  {service.shortDescription ? `${service.shortDescription} ` : ""}{service.longDescription || service.description}
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed font-normal">
                  At Quintessence Atelier, every {service.shortTitle.toLowerCase()} commission is guided by our core philosophy: great design lies in the balance between aesthetics, functionality, and craftsmanship. We treat every line, material selection, and proportion as an opportunity to shape something enduring and unmistakably personal.
                </p>
              </Reveal>

              {/* Action Buttons */}
              <Reveal delay={0.3}>
                <div className="pt-4 flex items-center gap-4 flex-wrap">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center justify-center px-7 py-3 bg-charcoal text-ivory text-xs sm:text-sm tracking-wide font-medium hover:bg-bronze transition-colors duration-200 rounded-full"
                  >
                    Enquire for this Service
                    <span className="ml-2" aria-hidden="true">&rarr;</span>
                  </Link>
                  <a
                    href={`https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
                      `Hello Quintessence Atelier, I would like to enquire about ${service.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 border border-charcoal/30 text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-charcoal/5 transition-colors duration-200 rounded-full"
                  >
                    Direct WhatsApp ↗
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Specification Box & Inset Detail */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal delay={0.15}>
                <div className="p-7 sm:p-8 rounded-[2px] bg-white border border-beige/80 shadow-[0_12px_32px_rgba(41,39,34,0.05)]">
                  <span className="text-[10px] uppercase tracking-widest text-taupe font-medium block mb-2">
                    Suitability & Intent
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl text-charcoal font-normal tracking-tight mb-3">
                    Ideal For
                  </h3>
                  <p className="text-charcoal/75 text-sm leading-relaxed mb-6 font-normal">
                    {service.idealFor ||
                      "Private residences, boutique commercial ventures, and clients seeking thoughtful, enduring design."}
                  </p>

                  <div className="pt-4 border-t border-beige/60">
                    <span className="text-[10px] uppercase tracking-widest text-taupe font-medium block mb-3">
                      Scope Coverage
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {service.scope?.map((item) => (
                        <span
                          key={item}
                          className="text-xs bg-[#F5F2EC] text-charcoal/80 px-3 py-1 rounded-full border border-beige/60"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Inset Detail Photo */}
              {service.insetDetail && (
                <Reveal delay={0.25}>
                  <div className="relative aspect-[16/10] rounded-[2px] overflow-hidden border border-beige/80 shadow-sm bg-[#EAE5DC]">
                    <Image
                      src={service.insetDetail}
                      alt={`${service.title} detail`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-ivory text-xs font-mono uppercase tracking-widest">
                      Detail & Materiality • QA Archives
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Deliverables & What's Included */}
      {service.deliverables && service.deliverables.length > 0 && (
        <section className="py-20 lg:py-28 bg-[#F4EFEA] border-b border-beige/70">
          <div className="container-wide">
            <div className="max-w-2xl mb-14">
              <Reveal>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-[1px] bg-taupe/60 inline-block" />
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                    Deliverables & Output
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-normal tracking-tight">
                  What we deliver for this discipline
                </h2>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {service.deliverables.map((item, idx) => (
                <Reveal key={item} delay={idx * 0.08}>
                  <div className="p-6 sm:p-7 rounded-[2px] bg-white border border-beige/80 shadow-sm h-full flex flex-col justify-between group hover:shadow-md transition-all duration-300">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xs text-taupe font-medium">
                          0{idx + 1}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-bronze/70 group-hover:scale-125 transition-transform" />
                      </div>
                      <h4 className="font-display text-lg text-charcoal font-medium mb-2 group-hover:text-bronze transition-colors">
                        {item}
                      </h4>
                    </div>
                    <span className="text-[11px] uppercase tracking-wider text-taupe font-mono mt-4 pt-3 border-t border-beige/50 block">
                      Quintessence Standard
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Service Specific Process Steps */}
      {service.processSteps && service.processSteps.length > 0 && (
        <section className="py-20 lg:py-28 border-b border-beige/60">
          <div className="container-wide">
            <div className="max-w-2xl mb-14">
              <Reveal>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-[1px] bg-taupe/60 inline-block" />
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                    Methodology
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-normal tracking-tight">
                  Our structured process
                </h2>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {service.processSteps.map((step, idx) => (
                <Reveal key={step.title} delay={idx * 0.1}>
                  <div className="p-6 sm:p-7 rounded-[2px] bg-white border border-beige/80 shadow-sm h-full">
                    <span className="inline-block w-8 h-8 rounded-full bg-charcoal text-ivory text-xs font-mono font-medium flex items-center justify-center mb-5">
                      0{idx + 1}
                    </span>
                    <h4 className="font-display text-xl text-charcoal font-normal tracking-tight mb-2">
                      {step.title}
                    </h4>
                    <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Special Callout for B2B 3D Visualisation */}
      {service.forFirms && (
        <section className="py-16 sm:py-20 bg-[#F4EFEA] border-b border-beige/70">
          <div className="container-wide">
            <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-[2px] bg-white border border-beige/80 shadow-sm flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-bronze/40 flex items-center justify-center text-bronze shrink-0 font-display text-2xl font-bold">
                3D
              </div>
              <div className="flex-1 text-center md:text-left">
                <span className="text-[10px] uppercase tracking-widest text-bronze font-medium block mb-1">
                  Design Firm Collaboration
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-charcoal font-normal tracking-tight mb-2">
                  Partnering with Architectural & Design Practices
                </h3>
                <p className="text-charcoal/70 text-sm leading-relaxed font-normal">
                  We offer flexible project-based rendering retainers and individual commission packages for studios needing external 3D muscle for client presentations and competition entries.
                </p>
              </div>
              <Link
                href="/contact?service=3D+Interior+Visualisation+and+Rendering"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-charcoal text-ivory text-xs sm:text-sm tracking-wide font-medium hover:bg-bronze transition-colors duration-200 rounded-full shrink-0"
              >
                Discuss Partnership
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 6. Turnkey Advisory Note */}
      <section className="py-14 sm:py-16 bg-[#FAF8F5] border-b border-beige/60">
        <div className="container-wide max-w-4xl text-center">
          <span className="text-[10px] uppercase tracking-widest text-taupe font-medium block mb-2">
            Execution Scope
          </span>
          <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed font-normal">
            &ldquo;{studioBeliefs.turnkeyNote}&rdquo; &mdash; Connect with our studio to discuss on-site supervision, artisan collaboration, or turnkey delivery options tailored to your project timeline.
          </p>
        </div>
      </section>

      {/* 7. Next Service Navigation Strip */}
      {nextService && (
        <section className="py-16 sm:py-20 bg-charcoal text-ivory">
          <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/50 font-mono block mb-1">
                Explore Next Practice
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-ivory font-normal">
                {nextService.title}
              </h3>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <Link
                href={`/services/${nextService.slug}`}
                className="inline-flex items-center justify-center px-7 py-3 bg-ivory text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-white transition-colors duration-300 rounded-full"
              >
                View {nextService.shortTitle}
                <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3 border border-ivory/30 text-ivory text-xs sm:text-sm tracking-wide font-medium hover:bg-ivory/10 transition-colors duration-300 rounded-full"
              >
                All {services.length} Services
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
