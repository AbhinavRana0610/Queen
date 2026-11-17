"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

export interface PageBannerMetaItem {
  label: string;
  value: string;
}

export interface PageBannerProps {
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  currentPage: string;
  meta?: PageBannerMetaItem[];
}

export function PageBanner({
  badge,
  title,
  description,
  image,
  imageAlt,
  currentPage,
  meta,
}: PageBannerProps) {
  return (
    <section className="relative w-full pt-32 sm:pt-36 lg:pt-42 pb-14 sm:pb-18 lg:pb-22 overflow-hidden border-b border-beige/60 select-none">
      {/* Background Architectural Backdrop */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-full"
        >
          <Image
            src={image}
            alt={imageAlt || title}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
            quality={92}
          />
        </motion.div>

        {/* Soft, warm ivory gradient overlays for luxury typography clarity */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/98 via-[#FAF8F5]/92 md:via-[#FAF8F5]/85 to-[#FAF8F5]/50 md:to-[#FAF8F5]/30 pointer-events-none" />
        {/* Top gradient for Header navigation legibility */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FAF8F5]/95 via-[#FAF8F5]/65 to-transparent pointer-events-none" />
        {/* Bottom subtle blend into following page section */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/70 to-transparent pointer-events-none" />
      </div>

      {/* Decorative Botanical Leaf (Bottom-Right Subtle Motif) */}
      <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 sm:translate-x-6 sm:translate-y-6 w-40 sm:w-52 lg:w-60 aspect-square pointer-events-none select-none z-10 opacity-30 rotate-[-15deg] blur-[0.5px]">
        <Image
          src="/images/olive-branch.png"
          alt=""
          fill
          sizes="(max-width: 640px) 160px, (max-width: 1024px) 208px, 240px"
          className="object-contain"
          priority={false}
        />
      </div>

      {/* Main Banner Content */}
      <div className="container-wide relative z-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          {/* Left Column: Breadcrumb, Badge, Headline & Subheading */}
          <div className="max-w-3xl">
            {/* Breadcrumb Navigation */}
            <Reveal>
              <nav aria-label="Breadcrumb" className="mb-4 sm:mb-5">
                <ol className="flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-taupe font-medium">
                  <li>
                    <Link
                      href="/"
                      className="hover:text-charcoal transition-colors duration-200"
                    >
                      Home
                    </Link>
                  </li>
                  <li className="text-taupe/40" aria-hidden="true">
                    /
                  </li>
                  <li className="text-charcoal" aria-current="page">
                    {currentPage}
                  </li>
                </ol>
              </nav>
            </Reveal>

            {/* Badge Tag */}
            <Reveal delay={0.08}>
              <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
                <span className="w-6 sm:w-9 h-[1px] bg-taupe/60 inline-block" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                  {badge}
                </span>
              </div>
            </Reveal>

            {/* Main Headline */}
            <Reveal delay={0.15}>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] text-charcoal font-normal tracking-tight leading-[1.08] mb-3.5 sm:mb-4 text-balance">
                {title}
              </h1>
            </Reveal>

            {/* Subheading / Description */}
            <Reveal delay={0.22}>
              <p className="text-charcoal/75 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-normal">
                {description}
              </p>
            </Reveal>
          </div>

          {/* Right Column: Metadata / Studio Specifications Placard (Desktop) */}
          {meta && meta.length > 0 && (
            <Reveal delay={0.28} className="shrink-0">
              <div className="hidden lg:flex flex-col space-y-3.5 bg-[#FAF8F5]/90 backdrop-blur-md px-6 py-4.5 rounded-[2px] border border-beige/90 shadow-[0_8px_24px_rgba(41,39,34,0.05)] text-left min-w-[230px]">
                {meta.map((item, index) => (
                  <div key={index} className="space-y-0.5">
                    <span className="block text-[9.5px] uppercase tracking-[0.22em] text-taupe font-medium">
                      {item.label}
                    </span>
                    <span className="block font-display text-[14.5px] text-charcoal font-medium tracking-tight">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        {/* Mobile/Tablet Metadata Row */}
        {meta && meta.length > 0 && (
          <div className="mt-6 pt-5 border-t border-taupe/25 lg:hidden">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {meta.map((item, index) => (
                <div key={index} className="space-y-0.5">
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-taupe font-medium">
                    {item.label}
                  </span>
                  <span className="block font-display text-xs sm:text-sm text-charcoal font-medium">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
