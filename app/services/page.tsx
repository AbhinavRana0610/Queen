import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Interior design, space planning, residential and commercial interiors, and design consultation — Quintessence Atelier's full range of design services.",
};

/* Service images mapped to service slugs */
const serviceImages: Record<string, string> = {
  "interior-design": "/images/hero-living-room.jpg",
  "space-planning": "/images/project-bedroom.jpg",
  "residential-interiors": "/images/project-kitchen.jpg",
  "commercial-interiors": "/images/project-commercial.jpg",
  "design-consultation": "/images/studio-about.jpg",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container-wide">
          <Reveal>
            <SectionLabel>Our Services</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="heading-xl mt-5 max-w-4xl">
              Comprehensive design, considered at every scale
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-charcoal/60 max-w-xl mt-6 text-lg leading-relaxed">
              From initial concept to final styling, our services are designed to
              meet your project wherever it is — and take it where it needs to go.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services Detail */}
      <section className="pb-24 lg:pb-36">
        <div className="container-wide">
          <StaggerContainer staggerDelay={0.1} className="space-y-20 lg:space-y-28">
            {services.map((service, i) => (
              <StaggerItem key={service.slug}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
                    i % 2 === 1 ? "lg:direction-rtl" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`lg:col-span-6 ${
                      i % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[4/3] img-zoom rounded-sm overflow-hidden">
                      <Image
                        src={serviceImages[service.slug] || "/images/hero-living-room.jpg"}
                        alt={`${service.title} — interior design example`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`lg:col-span-6 ${
                      i % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <span className="text-sm text-taupe font-mono block mb-3">
                      {service.number}
                    </span>
                    <h2 className="heading-md mb-4">{service.title}</h2>
                    <p className="text-charcoal/65 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm tracking-wide text-charcoal link-underline group"
                    >
                      Enquire about this service
                      <svg
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 lg:py-44 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/cta-architectural.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative z-10 container-wide text-center">
          <Reveal>
            <h2 className="heading-lg text-ivory max-w-2xl mx-auto mb-6">
              Have a project in mind?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-ivory/50 max-w-md mx-auto mb-10">
              Tell us about your space and let&apos;s explore what&apos;s possible together.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-ivory text-charcoal text-sm tracking-wide hover:bg-white transition-colors duration-300 rounded-sm"
            >
              Get in Touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
