"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative h-[100dvh] min-h-[580px] flex flex-col justify-between pt-20 sm:pt-22 lg:pt-24 pb-4 sm:pb-6 lg:pb-8 overflow-hidden">
      {/* Background Image — pristine luxury interior */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-living-room-exact.jpg"
          alt="Sun-drenched living room with travertine fireplace, built-in shelving, travertine coffee table, and bouclé furnishings"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          quality={95}
        />

        {/* Delicate natural gradient ensuring crystal-clear text contrast while preserving natural sunlight and leaf shadows */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4EE]/35 via-[#F7F4EE]/10 to-transparent w-full md:w-[55%] pointer-events-none" />
      </div>

      {/* Hero Main Content — split grid with typography on left and circular collage on right */}
      <div className="relative z-10 container-wide w-full my-auto py-2">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="md:col-span-7 max-w-2xl">
            {/* Tagline pill / label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex items-center gap-3 mb-3.5 sm:mb-4 lg:mb-5"
            >
              <span className="w-7 sm:w-8 h-[1px] bg-charcoal/50 inline-block" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-charcoal/70 font-medium">
                SPACES. INTERIORS. CRAFT.
              </span>
            </motion.div>

            {/* Main Editorial Headline — Cormorant Garamond luxury serif with italic flourish */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[2.75rem] sm:text-5xl md:text-[3.5rem] lg:text-[4.25rem] xl:text-[4.75rem] text-charcoal leading-[1.03] tracking-tight mb-4 sm:mb-5 lg:mb-6 font-normal"
            >
              <span>Thoughtfully</span>
              <br />
              <span>designed.</span>
              <br />
              <span className="italic font-normal">Aesthetically refined.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="text-charcoal/80 text-[15px] sm:text-base lg:text-[17px] font-normal max-w-lg mb-6 sm:mb-7 lg:mb-8 leading-relaxed"
            >
              Interior design &amp; 3D visualisation studio translating ideas into well-planned, timeless spaces.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.55 }}
              className="flex items-center gap-5 sm:gap-7 flex-wrap"
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 bg-charcoal text-ivory text-xs sm:text-[13px] tracking-wide px-6 sm:px-7 py-3 sm:py-3.5 hover:bg-[#5D3C18] transition-all duration-300 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.18)] font-medium"
              >
                Explore Projects
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <Link
                href="/contact"
                className="text-xs sm:text-[13px] tracking-wide text-charcoal underline underline-offset-4 decoration-charcoal/60 hover:decoration-charcoal hover:text-[#5D3C18] transition-colors duration-200 font-medium"
              >
                Discuss Your Space
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Clean Architectural Circular Interior Collage */}
          <div className="md:col-span-5 hidden md:flex justify-end items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.35,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
              whileHover={{
                scale: 1.025,
                transition: { duration: 0.35 },
              }}
              className="relative w-[320px] md:w-[380px] lg:w-[450px] xl:w-[500px] 2xl:w-[540px] max-w-[45vw] aspect-square cursor-pointer group"
            >
              {/* Layer 1: Wide Ambient Warm Halo Aura (Soft #CEB396 diffusion radiating into room) */}
              <div
                className="absolute -inset-6 sm:-inset-10 lg:-inset-14 rounded-full bg-[radial-gradient(circle,_rgba(206,179,150,0.85)_0%,_rgba(206,179,150,0.48)_45%,_rgba(184,153,120,0.22)_70%,_transparent_85%)] blur-3xl pointer-events-none transition-all duration-500 group-hover:scale-110"
              />

              {/* Layer 2: Concentrated Warm #CEB396 Back-Glow */}
              <div
                className="absolute -inset-2 sm:-inset-4 rounded-full bg-[radial-gradient(circle,_rgba(206,179,150,0.92)_0%,_rgba(195,166,134,0.58)_50%,_rgba(184,153,120,0.25)_75%,_transparent_90%)] blur-xl pointer-events-none transition-all duration-500 group-hover:scale-105"
              />

              {/* Layer 3: Circular Interior Collage with warm depth */}
              <div
                className="relative z-10 w-full h-full"
                style={{
                  filter:
                    "drop-shadow(0 20px 40px rgba(40, 30, 20, 0.35)) drop-shadow(0 8px 18px rgba(40, 30, 20, 0.2)) drop-shadow(0 0 30px rgba(206, 179, 150, 0.5))",
                }}
              >
                <Image
                  src="/images/circular-interior-collage.png"
                  alt="Curated circular interior collage by Quintessence Atelier"
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 768px) 320px, (max-width: 1024px) 380px, (max-width: 1280px) 450px, (max-width: 1536px) 500px, 540px"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Accent quote on left, scroll cue on right */}
      <div className="relative z-10 container-wide w-full flex items-end justify-between pt-2">
        {/* Bottom-left subtle detail line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center gap-3 py-1"
        >
          <span className="w-7 sm:w-8 h-[1px] bg-charcoal/45 inline-block" />
          <span className="text-[11px] sm:text-xs font-serif italic text-charcoal/75 tracking-wide">
            Considered design. Lasting character.
          </span>
        </motion.div>

        {/* Bottom-right subtle editorial indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="hidden sm:flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-charcoal/65 font-medium"
        >
          <span>SCROLL TO EXPLORE</span>
          <span aria-hidden="true" className="text-[11px] font-sans lowercase">v</span>
        </motion.div>
      </div>
    </section>
  );
}
