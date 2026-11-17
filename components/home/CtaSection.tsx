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
        <Reveal delay={0.1}>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-[2.65rem] text-ivory max-w-2xl mx-auto mb-3 sm:mb-4 font-normal tracking-tight leading-[1.18]">
            Create a space that is so totally you.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-ivory/75 text-xs sm:text-sm md:text-[15px] max-w-xl mx-auto mb-6 sm:mb-8 leading-relaxed font-normal">
            When you are designing new interiors or re-thinking an existing space, we would love to help you realise your ideas.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 sm:px-7 py-2.5 sm:py-3 bg-ivory text-charcoal text-xs sm:text-[13px] tracking-wide hover:bg-white transition-colors duration-300 rounded-full font-medium shadow-md"
            >
              Get in Touch
            </Link>
            <a
              href="tel:+919654042979"
              className="inline-flex items-center justify-center px-6 sm:px-7 py-2.5 sm:py-3 border border-ivory/40 text-ivory text-xs sm:text-[13px] tracking-wide hover:bg-ivory/10 hover:border-ivory transition-colors duration-300 rounded-full font-medium"
            >
              Call +91 9654042979
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
