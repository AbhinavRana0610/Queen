import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/Reveal";
import { PageBanner } from "@/components/PageBanner";
import { services, siteConfig, studioBeliefs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services — Quintessence Atelier",
  description:
    "Explore our 14 interior design, architecture, and 3D visualisation services — from residential and commercial interiors to facade designing, turnkey projects, and exterior design.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Top Banner Section */}
      <PageBanner
        currentPage="Services"
        badge="Our Services & Capabilities"
        title="Thoughtfully designed, functional and aesthetically refined spaces"
        description="We work across interior design and 3D visualisation, helping clients and design firms translate ideas into well-planned, visually compelling spaces. Our approach combines creativity, functionality, material exploration and attention to detail."
        image="/images/service-material-palette.jpg"
        imageAlt="Interior design materials, stone samples, timber and textiles palette"
        meta={[
          { label: "Studio Offerings", value: `${services.length} Disciplines` },
          { label: "Visualisation", value: "For Clients & Design Firms" },
          { label: "Turnkey & Execution", value: "Comprehensive Support" },
        ]}
      />

      {/* Services Grid Section */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="container-wide">
          {/* Header Introduction */}
          <div className="max-w-3xl mb-16 lg:mb-20">
            <Reveal>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-[1px] bg-taupe/60 inline-block" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                  Complete Scope of Practice
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight leading-[1.1] mb-4">
                From initial concept to photorealistic visualisation and tailored execution
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed">
                Whether you are an individual homeowner embarking on a complete sanctuary or a design firm seeking high-calibre 3D visualisation, our studio delivers precision, artistry, and material integrity.
              </p>
            </Reveal>
          </div>

          {/* 10 Services List */}
          <StaggerContainer staggerDelay={0.08} className="space-y-16 lg:space-y-24">
            {services.map((service, i) => {
              const isEven = i % 2 === 1;

              return (
                <StaggerItem key={service.slug}>
                  <div
                    id={service.slug}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-white p-6 sm:p-8 lg:p-10 rounded-[2px] border border-beige/70 shadow-[0_10px_30px_rgba(41,39,34,0.04)] hover:shadow-[0_16px_40px_rgba(41,39,34,0.08)] transition-all duration-500 scroll-mt-28"
                  >
                    {/* Visual Media Column */}
                    <div
                      className={`lg:col-span-6 ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="relative aspect-[4/3] rounded-[1px] overflow-hidden bg-[#EAE5DC] group">
                        <Image
                          src={service.image || "/images/hero-living-room.jpg"}
                          alt={`${service.primaryKeyword || service.title} — Quintessence Atelier`}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
                        
                        {/* Service Number Tag Overlay */}
                        <div className="absolute top-4 left-4 bg-[#FAF9F6]/95 backdrop-blur-sm px-3 py-1 rounded-[1px] border border-beige/80 text-xs font-mono font-medium text-charcoal shadow-sm">
                          {service.number}
                        </div>

                        {/* Special highlight tag for B2B visualisation */}
                        {service.forFirms && (
                          <div className="absolute top-4 right-4 bg-charcoal text-ivory px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-medium shadow-sm">
                            Firms & Businesses
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`lg:col-span-6 flex flex-col justify-between ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2 text-taupe font-mono text-xs uppercase tracking-widest">
                          <span>Practice 0{i + 1}</span>
                          <span>•</span>
                          <span className="text-bronze">Quintessence Atelier</span>
                        </div>

                        <Link
                          href={`/services/${service.slug}`}
                          className="group-hover/title:text-bronze transition-colors block"
                        >
                          <h3 className="font-display text-2xl sm:text-3xl text-charcoal hover:text-bronze transition-colors font-normal tracking-tight mb-2">
                            {service.primaryKeyword || service.title}
                          </h3>
                        </Link>

                        {service.isPair && service.supportingKeyword && (
                          <div className="mb-3 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFEA] border border-beige/80 text-[11px] font-mono text-charcoal/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-bronze" />
                            <span className="text-taupe uppercase text-[9.5px] tracking-wider font-sans font-medium">Supporting:</span>
                            <span className="font-medium text-charcoal">{service.supportingKeyword}</span>
                          </div>
                        )}

                        <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                          {service.description}
                        </p>

                        {/* Scope / Deliverables tags */}
                        {service.scope && (
                          <div className="mb-8">
                            <span className="text-[11px] uppercase tracking-wider text-taupe block mb-2 font-medium">
                              Typical Scope & Deliverables
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {service.scope.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-xs bg-[#F5F2EC] text-charcoal/80 px-3 py-1 rounded-full border border-beige/60"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-3 pt-4 border-t border-beige/60 flex-wrap">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center justify-center px-5 py-2.5 bg-charcoal text-ivory text-xs sm:text-sm tracking-wide font-medium hover:bg-bronze transition-colors duration-200 rounded-full"
                        >
                          Explore Service
                          <span className="ml-1.5" aria-hidden="true">&rarr;</span>
                        </Link>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.primaryKeyword || service.title)}`}
                          className="inline-flex items-center justify-center px-5 py-2.5 border border-charcoal/30 text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-charcoal/5 transition-colors duration-200 rounded-full"
                        >
                          Enquire
                        </Link>
                        <a
                          href={`https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
                            `Hello Quintessence Atelier, I would like to inquire about your "${service.primaryKeyword || service.title}" service.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-taupe hover:text-charcoal transition-colors tracking-wide underline underline-offset-4 font-normal ml-auto sm:ml-0"
                        >
                          WhatsApp ↗
                        </a>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Special B2B 3D Visualisation Section */}
      <section className="py-20 lg:py-28 bg-[#F4EFEA] border-y border-beige/70">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-bronze font-medium block mb-2">
                Specialized Collaborative Capability
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-normal tracking-tight leading-[1.12] mb-4">
                3D Visualisation & Rendering for Design Firms and Businesses
              </h2>
              <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                Beyond private residential and commercial commissions, Quintessence Atelier partners directly with architects, interior design studios, developers, and furniture designers. We translate architectural CAD plans, sketches, and specifications into hyper-realistic 3D visualisations that win pitches, align clients, and resolve lighting and materiality before ground is broken.
              </p>
              <div className="space-y-3 mb-8 text-xs sm:text-sm text-charcoal/80">
                <div className="flex items-start gap-2.5">
                  <span className="text-bronze font-bold">✓</span>
                  <span>Photorealistic architectural lighting & diurnal daylight simulations</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-bronze font-bold">✓</span>
                  <span>Exact material textures: marble veining, open-grain wood, textured plasters</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-bronze font-bold">✓</span>
                  <span>Bespoke custom furniture and joinery modeling from 2D section drawings</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-bronze font-bold">✓</span>
                  <span>Fast turnaround & collaborative design iterations for studios & agencies</span>
                </div>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <Link
                  href="/contact?service=3D+Interior+Visualisation+and+Rendering"
                  className="inline-flex items-center justify-center px-7 py-3 bg-charcoal text-ivory text-xs sm:text-sm tracking-wide font-medium hover:bg-bronze transition-colors duration-200 rounded-full"
                >
                  Request a Visualisation Collaboration
                  <span className="ml-2" aria-hidden="true">&rarr;</span>
                </Link>
                <a
                  href={siteConfig.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 border border-charcoal/30 text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-charcoal/5 transition-colors duration-200 rounded-full"
                >
                  View 3D Renders on Behance ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-[2px] overflow-hidden border border-beige/80 shadow-[0_20px_45px_rgba(41,39,34,0.12)] bg-[#EAE5DC]">
                <Image
                  src="/images/hero-living-room-exact.jpg"
                  alt="3D Interior Visualisation and Rendering by Quintessence Atelier"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Execution and Turnkey Services Note */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-beige/60">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-[2px] bg-white border border-beige/80 shadow-sm flex flex-col md:flex-row items-center gap-6 sm:gap-8">
            <div className="w-14 h-14 rounded-full bg-[#F4EFEA] border border-beige flex items-center justify-center text-charcoal shrink-0 font-display text-xl">
              QA
            </div>
            <div className="flex-1 text-center md:text-left">
              <span className="text-[10px] uppercase tracking-widest text-taupe font-medium block mb-1">
                Turnkey & Site Delivery
              </span>
              <h3 className="font-display text-xl sm:text-2xl text-charcoal font-normal tracking-tight mb-2">
                Turnkey & Execution Services
              </h3>
              <p className="text-charcoal/70 text-sm leading-relaxed font-normal">
                {studioBeliefs.turnkeyNote} Our team collaborates with seasoned civil contractors, bespoke joinery workshops, and MEP professionals to ensure that the physical build reflects the precision of our design documentation.
              </p>
            </div>
            <Link
              href="/contact?service=Turnkey+Execution"
              className="inline-flex items-center justify-center px-6 py-2.5 border border-charcoal text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-charcoal hover:text-ivory transition-colors duration-200 rounded-full shrink-0"
            >
              Discuss Scope
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 sm:py-32 lg:py-36 bg-charcoal text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/cta-architectural.jpg"
            alt=""
            fill
            className="object-cover opacity-20 mix-blend-luminosity"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative z-10 container-wide text-center max-w-3xl mx-auto">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 text-[10px] sm:text-xs uppercase tracking-[0.24em] text-ivory/50 font-medium mb-4">
              <span className="w-6 h-[1px] bg-ivory/30 inline-block" />
              Start Your Project
              <span className="w-6 h-[1px] bg-ivory/30 inline-block" />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory font-normal tracking-tight mb-5 leading-[1.12]">
              Have a space or 3D visualisation in mind?
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-ivory/65 max-w-lg mx-auto mb-10 text-sm sm:text-base leading-relaxed font-normal">
              Tell us about your project brief, timeline, and vision. We will guide you with a tailored proposal and clear path forward.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-ivory text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-white transition-colors duration-300 rounded-full shadow-sm"
              >
                Start a Conversation
              </Link>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-ivory/30 text-ivory text-xs sm:text-sm tracking-wide font-medium hover:bg-ivory/10 transition-colors duration-300 rounded-full"
              >
                Chat on WhatsApp ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
