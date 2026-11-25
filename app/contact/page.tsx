import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, founder, studioBeliefs } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Quintessence Atelier",
  description:
    "Connect with Quintessence Atelier and Founder Radhika k Rawat. Inquire about residential and commercial interior design, space planning, and 3D visualisation collaborations.",
};

const studioFAQs = [
  {
    question: "What scale of projects does Quintessence Atelier undertake?",
    answer:
      "We design complete residential transformations, private homes, luxury penthouses, boutique commercial venues, and custom furniture detailing. We also provide dedicated spatial design consultations.",
  },
  {
    question: "Do you collaborate with design firms and architects for 3D visualisation?",
    answer:
      "Yes. Quintessence Atelier provides photorealistic 3D interior visualisation and rendering services for architectural studios, interior design practices, and commercial businesses to translate 2D plans into compelling visual assets.",
  },
  {
    question: "How are execution and turnkey services handled?",
    answer:
      "Execution and turnkey services can be discussed based on the project scope and requirements. We collaborate closely with specialized contractors, artisans, and millwork fabricators to bring designs to fruition.",
  },
  {
    question: "How does the initial design consultation work?",
    answer:
      "Following your enquiry, Founder & Principal Designer Radhika k Rawat and our team will schedule a discovery conversation to review your spatial brief, timeline, and aesthetic goals before presenting a tailored scope proposal.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Top Banner Section */}
      <PageBanner
        currentPage="Contact"
        badge="Start a Conversation"
        title="Let’s begin a conversation about your space"
        description="Whether you are embarking on a residential sanctuary, crafting an immersive commercial space, or seeking 3D visualisation services for your design firm, we welcome your enquiry."
        image="/images/banner-contact.jpg"
        imageAlt="Modern architectural interior stairs and atmospheric lighting"
        meta={[
          { label: "Studio Founder", value: founder.name },
          { label: "Direct Phone", value: siteConfig.phone },
          { label: "Email", value: siteConfig.email },
        ]}
      />

      {/* Main Contact Section */}
      <section className="py-16 sm:py-20 lg:py-28 bg-[#FAF8F5]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Studio Information */}
            <div className="lg:col-span-5 space-y-10">
              <Reveal>
                <div className="bg-white p-8 sm:p-10 border border-beige/80 rounded-[2px] shadow-sm">
                  <span className="text-[10px] uppercase tracking-widest text-taupe font-medium block mb-2">
                    Studio Inquiries
                  </span>
                  <h2 className="font-display text-2xl text-charcoal font-normal tracking-tight mb-6">
                    Connect with {siteConfig.name}
                  </h2>

                  <div className="space-y-6 text-sm">
                    <div>
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-1 font-medium">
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
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-1 font-medium">
                        Phone & Direct Line
                      </span>
                      <a
                        href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                        className="text-charcoal hover:text-bronze font-medium transition-colors block"
                      >
                        {siteConfig.phone} ({siteConfig.phoneRaw})
                      </a>
                    </div>

                    <div>
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-1 font-medium">
                        Studio Location
                      </span>
                      <p className="text-charcoal/75">
                        Delhi NCR, India &mdash; Studio consultations by appointment. Serving clients nationwide & consulting internationally.
                      </p>
                    </div>

                    <div>
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-1 font-medium">
                        Principal Designer
                      </span>
                      <p className="text-charcoal/75">
                        {founder.name} &mdash; {founder.role}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-beige/80">
                      <span className="block text-xs uppercase tracking-widest text-taupe mb-3 font-medium">
                        Online Channels & Portfolio
                      </span>
                      <div className="flex items-center gap-4 flex-wrap">
                        <a
                          href={siteConfig.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-charcoal hover:text-bronze font-medium underline underline-offset-4"
                        >
                          Instagram ↗
                        </a>
                        <a
                          href={siteConfig.behance}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-charcoal hover:text-bronze font-medium underline underline-offset-4"
                        >
                          Behance Portfolio ↗
                        </a>
                        <a
                          href={siteConfig.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-charcoal hover:text-bronze font-medium underline underline-offset-4"
                        >
                          Direct WhatsApp ↗
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Architectural quote image card */}
              <Reveal delay={0.15}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] border border-beige/80 shadow-sm">
                  <Image
                    src="/images/contact-studio-entrance.jpg"
                    alt="Quintessence Atelier interior aesthetic"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-charcoal/40" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-ivory">
                    <p className="font-display text-lg italic font-normal text-ivory/95 mb-1">
                      &ldquo;Spaces. Interiors. Craft.&rdquo;
                    </p>
                    <p className="text-xs text-ivory/70 font-mono uppercase tracking-widest">
                      Quintessence Atelier
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Interactive Questionnaire */}
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 lg:py-24 bg-[#F4EFEA] border-t border-beige/70">
        <div className="container-wide max-w-4xl">
          <Reveal>
            <div className="text-center mb-14">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium block mb-2">
                Questions & Clarity
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-normal tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>
          </Reveal>

          <div className="space-y-6">
            {studioFAQs.map((faq, idx) => (
              <Reveal key={faq.question} delay={idx * 0.08}>
                <div className="bg-white p-6 sm:p-7 rounded-[2px] border border-beige/80 shadow-sm">
                  <h3 className="font-display text-lg sm:text-xl text-charcoal font-medium mb-2.5">
                    {faq.question}
                  </h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed font-normal">
                    {faq.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs text-taupe">
              Have a specific question not covered here? Reach us directly at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-charcoal underline underline-offset-4 hover:text-bronze"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
