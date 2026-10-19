"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/data";

export function CtaSection() {
  return (
    <section className="relative py-32 lg:py-44 overflow-hidden">
      {/* Background Image */}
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

      {/* Content */}
      <div className="relative z-10 container-wide text-center">
        <Reveal>
          <span className="label-sm text-ivory/40 inline-flex items-center gap-3 mb-6 justify-center">
            <span className="w-8 h-[1px] bg-ivory/20 inline-block" />
            Start a Conversation
            <span className="w-8 h-[1px] bg-ivory/20 inline-block" />
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-lg text-ivory max-w-2xl mx-auto mb-6">
            Let&apos;s shape a space that feels like you.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-ivory/60 max-w-md mx-auto mb-10 leading-relaxed">
            Whether you&apos;re beginning a new project or reimagining an existing
            one, we&apos;d love to hear your story.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-ivory text-charcoal text-sm tracking-wide hover:bg-white transition-colors duration-300 rounded-sm"
            >
              Get in Touch
            </Link>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center px-8 py-3.5 border border-ivory/30 text-ivory text-sm tracking-wide hover:bg-ivory/10 transition-colors duration-300 rounded-sm"
            >
              {siteConfig.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
