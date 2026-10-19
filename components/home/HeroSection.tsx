"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative h-[100dvh] min-h-[580px] max-h-[1080px] flex flex-col justify-between pt-20 sm:pt-22 lg:pt-24 pb-4 sm:pb-6 lg:pb-8 overflow-hidden">
      {/* Background Image — pristine luxury interior */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-living-room-exact.jpg"
          alt="Sun-drenched living room with travertine fireplace, built-in shelving, travertine coffee table, and bouclé furnishings"
          fill
          className="object-cover object-[center_65%] sm:object-center"
          priority
          sizes="100vw"
          quality={95}
        />

        {/* Soft, natural cream gradient overlay for absolute typography legibility on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/55 to-transparent w-full md:w-[65%] lg:w-[55%] pointer-events-none" />
        
        {/* Subtle top gradient for header clarity across all window light conditions */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ivory/70 via-ivory/20 to-transparent pointer-events-none" />

        {/* Subtle bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory/50 via-ivory/10 to-transparent pointer-events-none" />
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
              className="flex items-center gap-3 mb-3 sm:mb-4 lg:mb-5"
            >
              <span className="w-7 sm:w-8 h-[1px] bg-charcoal/50 inline-block" />
              <span className="text-[10px] sm:text-[11px] lg:text-xs uppercase tracking-[0.22em] text-charcoal/70 font-medium">
                Spaces. Interiors. Craft.
              </span>
            </motion.div>

            {/* Main Editorial Headline — responsive scale that prevents vertical overflow */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.5rem] sm:text-5xl md:text-[3.25rem] lg:text-[3.75rem] xl:text-[4.25rem] text-charcoal leading-[1.03] tracking-tight mb-3 sm:mb-4 lg:mb-5"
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
              className="text-charcoal/80 text-sm sm:text-base lg:text-lg font-normal max-w-md sm:max-w-lg mb-5 sm:mb-6 lg:mb-7 leading-relaxed"
            >
              Interior design & 3D visualisation studio translating ideas into well-planned, timeless spaces.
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
                className="inline-flex items-center gap-2.5 bg-charcoal text-ivory text-xs sm:text-[13px] tracking-wide px-6 sm:px-7 py-3 hover:bg-bronze transition-colors duration-200 rounded-full"
              >
                Explore Projects
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <Link
                href="/contact"
                className="text-xs sm:text-[13px] tracking-wide text-charcoal underline underline-offset-4 decoration-charcoal/60 hover:decoration-charcoal hover:text-bronze transition-colors duration-200 font-normal"
              >
                Discuss Your Space
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Circular Interior Collage with Rich Golden Background Shadow & Glow */}
          <div className="md:col-span-5 hidden md:flex justify-center md:justify-end items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                duration: 0.95,
                delay: 0.45,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
              whileHover={{
                scale: 1.035,
                rotate: 1,
                transition: { duration: 0.4 },
              }}
              className="relative w-[280px] md:w-[320px] lg:w-[380px] xl:w-[430px] aspect-square cursor-pointer group"
            >
              {/* Layer 1: Ambient Warm Halo Aura (Soft #CEB396 diffusion, gently breathing) */}
              <motion.div
                animate={{
                  opacity: [0.75, 1, 0.75],
                  scale: [0.95, 1.04, 0.95],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-4 sm:-inset-6 rounded-full bg-[radial-gradient(circle,_rgba(206,179,150,0.65)_0%,_rgba(206,179,150,0.38)_45%,_rgba(184,153,120,0.2)_70%,_transparent_85%)] blur-2xl pointer-events-none transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
              />

              {/* Layer 2: Concentrated Luxury #CEB396 Back-Shadow */}
              <div
                className="absolute inset-[3.4%] rounded-full pointer-events-none transition-all duration-500 group-hover:scale-105"
                style={{
                  background:
                    "radial-gradient(circle, rgba(206, 179, 150, 0.5) 0%, rgba(195, 166, 134, 0.35) 50%, rgba(175, 145, 115, 0.2) 80%, transparent 100%)",
                  boxShadow:
                    "0 0 35px 10px rgba(206, 179, 150, 0.55), 0 0 70px 24px rgba(206, 179, 150, 0.38), 0 20px 50px 14px rgba(168, 138, 107, 0.35), 0 0 110px 40px rgba(206, 179, 150, 0.25)",
                }}
              />

              {/* Layer 3: Architectural #CEB396 Rim Accent Ring */}
              <div className="absolute inset-[3.4%] rounded-full border-[1.5px] border-[#CEB396]/70 shadow-[inset_0_0_18px_rgba(206,179,150,0.35),0_0_18px_rgba(206,179,150,0.4)] pointer-events-none transition-all duration-500 group-hover:border-[#CEB396] group-hover:shadow-[inset_0_0_24px_rgba(206,179,150,0.5),0_0_28px_rgba(206,179,150,0.6)]" />

              {/* Layer 4: Circular Collage Image with #CEB396 multi-layer drop-shadow */}
              <div
                className="relative z-10 w-full h-full"
                style={{
                  filter:
                    "drop-shadow(0 0 20px rgba(206, 179, 150, 0.6)) drop-shadow(0 14px 32px rgba(184, 153, 120, 0.45)) drop-shadow(0 22px 45px rgba(140, 115, 90, 0.35))",
                }}
              >
                <Image
                  src="/images/circular-interior-collage.png"
                  alt="Curated circular interior collage by Quintessence Atelier"
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, (max-width: 1280px) 380px, 430px"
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
          <span className="w-6 sm:w-8 h-[1px] bg-charcoal/40 inline-block" />
          <span className="text-[11px] sm:text-xs font-serif italic text-charcoal/70">
            Considered design. Lasting character.
          </span>
        </motion.div>

        {/* Bottom-right subtle editorial indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="hidden sm:flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-charcoal/60"
        >
          <span>Scroll to explore</span>
          <span aria-hidden="true">&darr;</span>
        </motion.div>
      </div>
    </section>
  );
}
