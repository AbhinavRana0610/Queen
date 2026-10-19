import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { processSteps, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Quintessence Atelier — an interior design studio creating considered, refined spaces that balance beauty with purposeful living.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container-wide">
          <Reveal>
            <SectionLabel>About the Studio</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="heading-xl mt-5 max-w-4xl">
              Design rooted in empathy, refined through craft
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Studio Introduction */}
      <section className="pb-24 lg:pb-36">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Image */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="relative aspect-[4/3] img-zoom rounded-sm overflow-hidden">
                  <Image
                    src="/images/studio-about.jpg"
                    alt="Interior design studio workspace with material samples and mood boards"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    priority
                  />
                </div>
              </Reveal>
            </div>

            {/* Philosophy */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <Reveal>
                <h2 className="heading-md mb-6">Our Philosophy</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-charcoal/70 leading-relaxed mb-4">
                  At Quintessence Atelier, we believe that the spaces we inhabit
                  shape the way we feel, think, and connect. Our practice is
                  founded on the conviction that good design is not merely visual
                  — it is experiential.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-charcoal/70 leading-relaxed mb-4">
                  We approach every project as a collaboration, beginning with
                  careful listening and progressing through a considered process
                  of exploration, refinement, and execution. Each space we create
                  is shaped by its context — the people who will live in it, the
                  light that fills it, and the stories it should tell.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-charcoal/70 leading-relaxed">
                  Our commitment is to design that endures — spaces that grow
                  more beautiful with time, never driven by trends but by
                  timeless principles of proportion, materiality, and warmth.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-36 bg-beige/30">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Reveal>
              <SectionLabel>Our Values</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="heading-lg mt-5">What guides our work</h2>
            </Reveal>
          </div>

          <StaggerContainer
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
          >
            {[
              {
                title: "Intentional Design",
                description:
                  "Every choice — from the grain of a timber to the weight of a curtain — is made with purpose. We design with intention, never by accident.",
              },
              {
                title: "Material Honesty",
                description:
                  "We celebrate natural materials in their truest form. Stone, wood, linen, and metal speak a quiet language of quality and permanence.",
              },
              {
                title: "Collaborative Spirit",
                description:
                  "The best spaces emerge from genuine partnership. We listen deeply, share openly, and invite our clients into every stage of the creative process.",
              },
            ].map((value) => (
              <StaggerItem key={value.title}>
                <div className="text-center lg:text-left">
                  <h3 className="font-display text-xl mb-3">{value.title}</h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 lg:py-36">
        <div className="container-wide">
          <div className="max-w-2xl mb-16">
            <Reveal>
              <SectionLabel>Our Process</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="heading-lg mt-5 mb-4">
                From first conversation to final detail
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-charcoal/60 leading-relaxed">
                Our design process is structured to give each project the
                attention it deserves — moving at a pace that allows ideas to
                develop naturally and details to be perfected.
              </p>
            </Reveal>
          </div>

          <StaggerContainer staggerDelay={0.1} className="space-y-0">
            {processSteps.map((step, i) => (
              <StaggerItem key={step.number}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 border-b border-beige first:border-t">
                  <div className="lg:col-span-1">
                    <span className="text-sm text-taupe font-mono">
                      {step.number}
                    </span>
                  </div>
                  <div className="lg:col-span-3">
                    <h3 className="font-display text-2xl">{step.title}</h3>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-charcoal/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-36 bg-charcoal text-ivory">
        <div className="container-wide text-center">
          <Reveal>
            <h2 className="heading-lg text-ivory max-w-2xl mx-auto mb-6">
              Ready to begin your project?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-ivory/50 max-w-md mx-auto mb-10">
              We&apos;d love to learn about your space and discuss how we can bring
              your vision to life.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-ivory text-charcoal text-sm tracking-wide hover:bg-white transition-colors duration-300 rounded-sm"
            >
              Start a Conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
