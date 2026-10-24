"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  AnimatePresence,
} from "framer-motion";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { processSteps, founder, studioBeliefs, siteConfig } from "@/lib/data";

// 3D Tilt Card Component for Values
function ValueCard({
  value,
  index,
  materialTag,
  materialTexture,
}: {
  value: { title: string; description: string };
  index: number;
  materialTag: string;
  materialTexture: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const matRotations = ["rotate-[1.5deg]", "-rotate-[1.5deg]", "rotate-[2deg]"];
  const matColors = [
    "bg-[#E2DAC8] border-[#CFC5B1]",
    "bg-[#D9CEBA] border-[#C5B9A4]",
    "bg-[#D4CCBD] border-[#BFB6A5]",
  ];

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group cursor-pointer w-full h-full"
    >
      {/* Textured Backing Board (Physical atelier craft look) */}
      <div
        className={`absolute -inset-2.5 sm:-inset-3 rounded-[2px] shadow-sm pointer-events-none transition-transform duration-500 ${
          matColors[index % 3]
        } border ${matRotations[index % 3]}`}
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 0%, rgba(0,0,0,0.03) 100%)`,
        }}
      />

      {/* Main Card */}
      <div className="relative h-full bg-[#FAF9F6] p-7 sm:p-8 rounded-[2px] border border-[#E8E2D5] shadow-[0_16px_36px_rgba(41,39,34,0.08)] group-hover:shadow-[0_24px_50px_rgba(41,39,34,0.16)] transition-all duration-500 flex flex-col justify-between">
        <div>
          {/* Top Row: Index Badge & Material Spec */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-beige/60">
            <span className="font-mono text-xs text-taupe font-medium tracking-widest">
              0{index + 1}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-taupe font-medium px-2.5 py-1 bg-beige/40 rounded-[1px]">
              {materialTag}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display text-2xl text-charcoal font-normal tracking-tight mb-3.5 group-hover:text-charcoal transition-colors">
            {value.title}
          </h3>

          {/* Description */}
          <p className="text-charcoal/70 text-sm leading-relaxed font-normal">
            {value.description}
          </p>
        </div>

        {/* Bottom Tactile Note */}
        <div className="mt-8 pt-4 border-t border-beige/40 flex items-center justify-between text-[11px] text-taupe">
          <span>{materialTexture}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-bronze/60 group-hover:scale-150 transition-transform duration-300" />
        </div>
      </div>
    </motion.div>
  );
}

export function AboutClientContent() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax scroll effects across the page
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const leafY = useTransform(scrollYProgress, [0, 1], [-80, 140]);
  const leafRotate = useTransform(scrollYProgress, [0, 1], [0, 25]);
  const floatingPhotoY = useTransform(scrollYProgress, [0, 0.4], [30, -30]);

  const materialSwatches = [
    { name: "Roman Travertine", desc: "Honed natural stone with organic striations", color: "bg-[#E5DFD4]" },
    { name: "Raw Belgian Linen", desc: "Tactile, breathable woven drape & upholstery", color: "bg-[#ECE6DC]" },
    { name: "Smoked American Walnut", desc: "Deep rich architectural grain & joinery", color: "bg-[#7A6958]" },
    { name: "Hand-Patinated Brass", desc: "Living metal finish that deepens with grace", color: "bg-[#B49E7C]" },
  ];

  return (
    <div ref={containerRef} className="relative w-full bg-[#FAF8F5] text-charcoal overflow-hidden">
      {/* 1. Top Banner Section */}
      <PageBanner
        currentPage="About"
        badge="About Quintessence Atelier"
        title="Spaces. Interiors. Craft."
        description="Quintessence Atelier was founded with the belief that great design lies in the balance between aesthetics, functionality and craftsmanship. We work across interior design and 3D visualisation, helping clients and design firms translate ideas into well-planned, visually compelling spaces."
        image="/images/hero-living-room.jpg"
        imageAlt="Quintessence Atelier interior design studio living space"
        meta={[
          { label: "Founder & Lead", value: founder.name },
          { label: "Practice", value: "Interiors & 3D Visualisation" },
          { label: "Studio Model", value: "Collaborative Practice" },
        ]}
      />

      {/* Floating Botanical Parallax Foliage */}
      <motion.div
        style={{ y: leafY, rotate: leafRotate }}
        className="hidden lg:block absolute right-0 top-[600px] w-64 md:w-80 aspect-square pointer-events-none select-none z-10 opacity-35"
      >
        <Image
          src="/images/olive-branch.png"
          alt=""
          fill
          className="object-contain"
          priority={false}
        />
      </motion.div>

      {/* 2. Studio Introduction & Philosophy (Editorial Multi-Plane Layout) */}
      <section className="py-20 sm:py-28 lg:py-36 relative z-10 border-b border-beige/60">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left Column: Multi-Layered Physical Atelier Collage */}
            <div className="lg:col-span-6 relative">
              <Reveal>
                <div className="relative group">
                  {/* Textured Underlay Mat */}
                  <div
                    className="absolute -inset-3 sm:-inset-4 bg-[#E4DDD0] border border-[#D1C7B7] rounded-[2px] shadow-sm rotate-[-2deg] transition-transform duration-700 group-hover:rotate-[-1deg]"
                    style={{
                      backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 0%, rgba(0,0,0,0.04) 100%)`,
                    }}
                  />

                  {/* Main Studio Workspace Image */}
                  <div className="relative bg-[#FAF9F6] p-3 sm:p-4 pb-5 rounded-[2px] border border-[#E8E2D5] shadow-[0_20px_45px_rgba(41,39,34,0.12)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1px] bg-[#EAE5DC]">
                      <Image
                        src="/images/studio-about.jpg"
                        alt="Interior design studio workspace with material samples and mood boards"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority
                      />
                    </div>
                    {/* Caption Tag */}
                    <div className="pt-3 flex items-center justify-between text-[11px] uppercase tracking-widest text-taupe font-medium">
                      <span>Quintessence Atelier Workspace</span>
                      <span>No. 01 / Studio Archives</span>
                    </div>
                  </div>

                  {/* Overlapping Floating Polaroid Detail (Scroll Parallax) */}
                  <motion.div
                    style={{ y: floatingPhotoY }}
                    className="hidden sm:block absolute -right-6 -bottom-10 w-44 lg:w-52 bg-[#FAF9F6] p-2.5 pb-4 rounded-[2px] border border-[#E8E2D5] shadow-[0_24px_50px_rgba(41,39,34,0.18)] rotate-[4deg] z-20 group-hover:rotate-[2deg] transition-transform duration-500"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-[1px] mb-2 bg-[#EAE5DC]">
                      <Image
                        src="/images/detail-travertine-table.jpg"
                        alt="Tactile stone and material detail"
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                    </div>
                    <span className="block text-[9.5px] uppercase tracking-wider text-taupe font-mono text-center">
                      Material Tactility
                    </span>
                  </motion.div>

                  {/* Rotating Studio Monogram Stamp Seal */}
                  <div className="absolute -left-6 -top-6 w-20 h-20 rounded-full border border-taupe/40 bg-[#FAF8F5]/90 backdrop-blur-sm flex items-center justify-center p-2 shadow-sm pointer-events-none z-20">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      className="w-full h-full flex items-center justify-center text-[7.5px] uppercase tracking-[0.25em] text-taupe font-mono text-center"
                    >
                      Quintessence • Atelier • Spaces • Craft •
                    </motion.div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Studio Philosophy & Client Brief Content */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-8 h-[1px] bg-taupe/60 inline-block" />
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                    Our Philosophy
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-charcoal font-normal tracking-tight leading-[1.12] mb-6">
                  {studioBeliefs.foundation}
                </h2>
              </Reveal>

              <div className="space-y-4 text-charcoal/75 text-sm sm:text-base leading-relaxed font-normal">
                <Reveal delay={0.18}>
                  <p>
                    {studioBeliefs.philosophy}
                  </p>
                </Reveal>

                <Reveal delay={0.25}>
                  <p>
                    {studioBeliefs.approach}
                  </p>
                </Reveal>

                <Reveal delay={0.32}>
                  <p>
                    {siteConfig.description}
                  </p>
                </Reveal>
              </div>

              {/* Studio Signature Signoff */}
              <Reveal delay={0.4}>
                <div className="mt-8 pt-6 border-t border-beige/60 flex items-center justify-between">
                  <div>
                    <span className="block font-display text-lg text-charcoal font-medium">
                      Quintessence Atelier
                    </span>
                    <span className="block text-xs uppercase tracking-widest text-taupe font-medium mt-0.5">
                      Spaces. Interiors. Craft.
                    </span>
                  </div>
                  <div className="text-right font-mono text-xs text-taupe/70">
                    Design & Visualisation
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission Cards */}
      <section className="py-20 sm:py-24 bg-[#F4EFEA] border-b border-beige/70">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Vision Card */}
            <Reveal>
              <div className="p-8 sm:p-10 rounded-[2px] bg-white border border-beige/80 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-beige/60">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-taupe font-medium">
                    Our Vision
                  </span>
                  <span className="w-2 h-2 rounded-full bg-bronze" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-charcoal font-normal tracking-tight mb-4">
                  Spaces of Enduring Character
                </h3>
                <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed font-normal">
                  {studioBeliefs.vision}
                </p>
              </div>
            </Reveal>

            {/* Mission Card */}
            <Reveal delay={0.12}>
              <div className="p-8 sm:p-10 rounded-[2px] bg-white border border-beige/80 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-beige/60">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-taupe font-medium">
                    Our Mission
                  </span>
                  <span className="w-2 h-2 rounded-full bg-charcoal" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-charcoal font-normal tracking-tight mb-4">
                  Functional & Detailed Design Solutions
                </h3>
                <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed font-normal">
                  {studioBeliefs.mission}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Founder & Studio Leadership Section */}
      <section className="py-24 sm:py-32 lg:py-36 relative z-10 border-b border-beige/60">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Founder Portrait Visual */}
              <div className="lg:col-span-5">
                <Reveal>
                  <div className="relative aspect-[3/4] rounded-[2px] overflow-hidden bg-[#EAE5DC] border border-beige/80 shadow-[0_20px_45px_rgba(41,39,34,0.12)]">
                    <Image
                      src="/founder-img.png"
                      alt={`${founder.name} — ${founder.role}`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-ivory">
                      <span className="text-[10px] uppercase tracking-widest text-ivory/70 block mb-1">
                        Principal Designer
                      </span>
                      <span className="font-display text-2xl block">
                        {founder.name}
                      </span>
                      <span className="text-xs text-ivory/80 font-light mt-0.5 block">
                        {founder.role}
                      </span>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Founder Bio & Collaborative Model */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <Reveal>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-6 h-[1px] bg-taupe/60 inline-block" />
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                      Studio Leadership
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <h2 className="font-display text-3xl sm:text-4xl text-charcoal font-normal tracking-tight mb-4 leading-[1.12]">
                    {founder.name}
                  </h2>
                </Reveal>

                <Reveal delay={0.15}>
                  <p className="text-bronze font-medium text-sm sm:text-base mb-4">
                    {founder.profile}
                  </p>
                </Reveal>

                <Reveal delay={0.2}>
                  <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    {founder.bio}
                  </p>
                </Reveal>

                <Reveal delay={0.25}>
                  <div className="p-5 rounded-[2px] bg-[#F4EFEA] border border-beige/80 mb-8">
                    <span className="text-[10px] uppercase tracking-widest text-taupe font-medium block mb-1">
                      Collaborative Studio Model
                    </span>
                    <p className="text-charcoal/75 text-xs sm:text-sm leading-relaxed font-normal">
                      {founder.studioModel}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.3}>
                  <div className="flex items-center gap-4 flex-wrap">
                    <a
                      href={siteConfig.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-2.5 border border-charcoal/30 text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-charcoal/5 transition-colors duration-200 rounded-full"
                    >
                      Instagram ↗
                    </a>
                    <a
                      href={siteConfig.behance}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-2.5 bg-charcoal text-ivory text-xs sm:text-sm tracking-wide font-medium hover:bg-bronze transition-colors duration-200 rounded-full"
                    >
                      View Radhika&apos;s Behance ↗
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center px-6 py-2.5 border border-charcoal/30 text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-charcoal/5 transition-colors duration-200 rounded-full"
                    >
                      Connect with the Studio &rarr;
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Values ("What guides our work") — 3D Interactive Swatch Cards */}
      <section className="py-24 sm:py-32 lg:py-38 relative z-10 border-b border-beige/60">
        <div className="container-wide">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-8 h-[1px] bg-taupe/60 inline-block" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                  Our Values
                </span>
                <span className="w-8 h-[1px] bg-taupe/60 inline-block" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight leading-[1.08] mb-4">
                What guides our work
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed font-normal">
                Our foundational principles anchor every design decision, ensuring enduring authenticity and spatial integrity.
              </p>
            </Reveal>
          </div>

          {/* 3D Interactive Values Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {[
              {
                title: "Intentional Design",
                description:
                  "Every choice — from the grain of a timber to the weight of a curtain — is made with purpose. We design with intention, never by accident.",
                materialTag: "Purpose & Proportion",
                materialTexture: "Architectural Precision",
              },
              {
                title: "Material Honesty",
                description:
                  "We celebrate natural materials in their truest form. Stone, wood, linen, and metal speak a quiet language of quality and permanence.",
                materialTag: "Tactility & Truth",
                materialTexture: "Raw Natural Textures",
              },
              {
                title: "Collaborative Spirit",
                description:
                  "The best spaces emerge from genuine partnership. We listen deeply, share openly, and invite our clients and partner firms into every stage of the creative process.",
                materialTag: "Client Partnership",
                materialTexture: "Shared Dialogue",
              },
            ].map((value, idx) => (
              <Reveal key={value.title} delay={idx * 0.12}>
                <ValueCard
                  value={value}
                  index={idx}
                  materialTag={value.materialTag}
                  materialTexture={value.materialTexture}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Process ("From first conversation to final detail") — Interactive Dual-Panel Journey */}
      <section className="py-24 sm:py-32 lg:py-38 bg-[#F5F2EC] relative z-10 border-b border-beige/60">
        <div className="container-wide">
          {/* Header */}
          <div className="max-w-2xl mb-14 sm:mb-18">
            <Reveal>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-[1px] bg-taupe/60 inline-block" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                  Our Process
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-charcoal font-normal tracking-tight leading-[1.08] mb-4">
                From first conversation to final detail
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed font-normal">
                Our design process is structured to give each project the attention it deserves — moving at a pace that allows ideas to develop naturally and details to be perfected.
              </p>
            </Reveal>
          </div>

          {/* Interactive Dual-Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Steps Accordion */}
            <div className="lg:col-span-7 space-y-4">
              {processSteps.map((step, idx) => {
                const isCurrent = idx === activeStep;

                return (
                  <motion.div
                    key={step.number}
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`p-6 sm:p-7 rounded-[2px] border transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? "bg-[#FAF8F5] border-charcoal/30 shadow-md ring-1 ring-charcoal/10"
                        : "bg-white/60 border-beige hover:bg-white hover:border-beige/90"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-4">
                        <span
                          className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-xs font-medium transition-all duration-300 ${
                            isCurrent
                              ? "bg-charcoal text-ivory border-charcoal"
                              : "border-taupe/40 text-taupe"
                          }`}
                        >
                          {step.number}
                        </span>
                        <h3 className="font-display text-2xl text-charcoal font-medium tracking-tight">
                          {step.title}
                        </h3>
                      </div>
                      <span className="text-[11px] uppercase tracking-wider text-taupe font-mono mt-1">
                        Phase 0{idx + 1}
                      </span>
                    </div>

                    <p className="text-charcoal/70 text-sm leading-relaxed font-normal pl-12">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Sticky Visual Window */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative bg-[#FAF9F6] p-3 sm:p-4 rounded-[2px] border border-beige/90 shadow-[0_20px_45px_rgba(41,39,34,0.12)]">
                {/* Visual Image with Cross-fade transition */}
                <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[1px] bg-[#EAE5DC]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={processSteps[activeStep].image}
                        alt={processSteps[activeStep].title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Visual Caption Bar */}
                <div className="pt-3.5 flex items-center justify-between border-t border-beige/60 mt-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-taupe font-medium">
                      Active Step • Phase 0{activeStep + 1}
                    </span>
                    <span className="block font-display text-lg text-charcoal font-medium">
                      {processSteps[activeStep].title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {processSteps.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveStep(i)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          i === activeStep ? "w-6 bg-charcoal" : "bg-taupe/40"
                        }`}
                        aria-label={`Jump to step ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Material Tactility Strip */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-beige/60">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-beige/60 gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-taupe font-medium block mb-1">
                Material Philosophy
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-charcoal font-normal tracking-tight">
                Authentic materiality, honestly expressed
              </h3>
            </div>
            <p className="text-charcoal/60 text-xs sm:text-sm max-w-sm">
              We curate stones, timbers, and textiles that age gracefully and acquire character over time.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {materialSwatches.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.08}>
                <div className="p-4 sm:p-5 rounded-[2px] bg-white border border-beige/70 hover:border-bronze transition-all duration-300 group">
                  <div className={`w-full aspect-[4/2.5] rounded-[1px] mb-3.5 ${item.color} shadow-inner relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent pointer-events-none" />
                  </div>
                  <span className="block font-display text-base text-charcoal font-medium group-hover:text-bronze transition-colors">
                    {item.name}
                  </span>
                  <span className="block text-xs text-charcoal/60 leading-snug mt-1 font-normal">
                    {item.desc}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Section */}
      <section className="relative py-24 sm:py-28 lg:py-32 bg-charcoal text-ivory overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/cta-architectural.jpg"
            alt=""
            fill
            className="object-cover opacity-20 mix-blend-luminosity"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/70" />
        </div>

        <div className="container-wide relative z-10 text-center max-w-3xl mx-auto">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 text-[10px] sm:text-xs uppercase tracking-[0.24em] text-ivory/50 font-medium mb-4">
              <span className="w-6 h-[1px] bg-ivory/30 inline-block" />
              Start Your Journey
              <span className="w-6 h-[1px] bg-ivory/30 inline-block" />
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ivory font-normal tracking-tight leading-[1.12] mb-5">
              Ready to begin your project?
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-ivory/65 text-sm sm:text-base leading-relaxed max-w-lg mx-auto mb-10 font-normal">
              We&apos;d love to learn about your space and discuss how we can bring your vision to life.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-ivory text-charcoal text-xs sm:text-sm tracking-wide font-medium hover:bg-white transition-colors duration-300 rounded-full shadow-sm"
              >
                Start a Conversation
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-ivory/30 text-ivory text-xs sm:text-sm tracking-wide font-medium hover:bg-ivory/10 transition-colors duration-300 rounded-full"
              >
                Explore Portfolio ↗
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
