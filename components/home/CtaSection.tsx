"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/data";

export function CtaSection() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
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
          <span className="label-sm text-ivory/50 inline-flex items-center gap-2.5 mb-3 sm:mb-4 justify-center text-[10px] sm:text-xs">
            <span className="w-6 sm:w-8 h-[1px] bg-ivory/25 inline-block" />
            Start a Conversation
            <span className="w-6 sm:w-8 h-[1px] bg-ivory/25 inline-block" />
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-ivory max-w-xl mx-auto mb-3 sm:mb-4 font-normal tracking-tight leading-[1.18]">
            Let&apos;s shape a space that feels like you.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-ivory/70 text-xs sm:text-sm max-w-md mx-auto mb-6 sm:mb-8 leading-relaxed font-normal">
            Whether you&apos;re beginning a new project or reimagining an existing
            one, we&apos;d love to hear your story.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 sm:px-7 py-2.5 sm:py-3 bg-ivory text-charcoal text-xs sm:text-[13px] tracking-wide hover:bg-white transition-colors duration-300 rounded-full font-medium"
            >
              Get in Touch
            </Link>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center px-6 sm:px-7 py-2.5 sm:py-3 border border-ivory/30 text-ivory text-xs sm:text-[13px] tracking-wide hover:bg-ivory/10 transition-colors duration-300 rounded-full font-medium"
            >
              {siteConfig.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
