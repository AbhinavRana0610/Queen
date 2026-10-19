import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/data";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Quintessence Atelier for bespoke interior design, spatial planning, and residential & commercial transformations.",
};

const studioFAQs = [
  {
    question: "What scale of projects does Quintessence Atelier undertake?",
    answer:
      "We take on full residential transformations, luxury apartments, private villas, boutique commercial spaces, and select bespoke room renovations. We also offer focused spatial design consultations.",
  },
  {
    question: "How does the initial engagement work?",
    answer:
      "Following your enquiry submission, we schedule a preliminary discovery call to discuss your brief, spatial layout, and vision. We then provide a tailored design fee proposal outlining deliverables and project milestones.",
  },
  {
    question: "Do you undertake projects outside Delhi NCR?",
    answer:
      "Yes. While our primary studio operations are based in Delhi NCR, we execute projects across major Indian cities and provide remote design consultation services globally.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-14 lg:pt-40 lg:pb-20">
        <div className="container-wide">
          <Reveal>
            <SectionLabel>Get In Touch</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="heading-xl mt-5 max-w-4xl text-balance">
              Let’s begin a conversation about your space
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-charcoal/70 max-w-2xl mt-6 text-lg leading-relaxed">
              Whether you are embarking on a complete home renovation, shaping a new commercial venue, or seeking bespoke spatial guidance, we welcome your inquiry.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="pb-24 lg:pb-36">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Studio Information */}
            <div className="lg:col-span-5 space-y-10">
              <Reveal>
                <div className="bg-beige/30 p-8 border border-beige/60">
                  <h2 className="heading-sm mb-6">Studio Inquiries</h2>

                  <div className="space-y-6 text-sm">
                    <div>
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-1">
                        Direct Email
                      </span>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-charcoal hover:text-bronze font-medium transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>

                    <div>
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-1">
                        Phone & WhatsApp
                      </span>
                      <a
                        href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                        className="text-charcoal hover:text-bronze font-medium transition-colors block"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>

                    <div>
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-1">
                        Studio Hours
                      </span>
                      <p className="text-charcoal/75">
                        Monday &ndash; Saturday: 10:00 AM &ndash; 7:00 PM IST
                      </p>
                    </div>

                    <div>
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-1">
                        Location & Reach
                      </span>
                      <p className="text-charcoal/75">
                        Delhi NCR, India &mdash; Executing projects nationwide & consulting internationally.
                      </p>
                    </div>

                    <div className="pt-2 border-t border-beige/80">
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-2">
                        Online Portfolio
                      </span>
                      <div className="flex items-center gap-4">
                        <a
                          href={siteConfig.behance}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs uppercase tracking-widest text-charcoal/80 hover:text-bronze link-underline"
                        >
                          Behance &rarr;
                        </a>
                        <a
                          href={siteConfig.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs uppercase tracking-widest text-charcoal/80 hover:text-bronze link-underline"
                        >
                          WhatsApp &rarr;
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Architectural quote image card */}
              <Reveal delay={0.15}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-beige/60">
                  <Image
                    src="/images/cta-architectural.jpg"
                    alt="Quintessence Atelier interior aesthetic"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-[1px] p-6 flex flex-col justify-end text-ivory">
                    <p className="font-display italic text-base leading-snug">
                      &ldquo;Spaces that balance architectural discipline with the quiet comfort of home.&rdquo;
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ & What to Expect */}
      <section className="bg-beige/20 py-20 lg:py-28 border-t border-beige">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionLabel>Process & Advisory</SectionLabel>
                <h2 className="heading-md mt-4">Frequently Asked Questions</h2>
                <p className="text-charcoal/70 text-sm mt-4 leading-relaxed">
                  Have questions about our fee structure, timelines, or workflow? Here is what clients frequently ask when starting out.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <StaggerContainer staggerDelay={0.1} className="space-y-8">
                {studioFAQs.map((faq, index) => (
                  <StaggerItem key={index}>
                    <div className="bg-white/70 p-6 sm:p-8 border border-beige/70">
                      <h3 className="font-display text-lg sm:text-xl text-charcoal mb-3">
                        {faq.question}
                      </h3>
                      <p className="text-charcoal/70 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
