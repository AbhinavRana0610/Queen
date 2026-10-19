"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  type Variants,
} from "framer-motion";

interface StepConfig {
  number: string;
  title: string;
  shortDescription: string;
  image: string;
  photoAspect: string;
  cardRotation: string;
  cardHoverRotation: string;
  matRotation: string;
  matBg: string;
  matBorder: string;
  desktopTranslateY: string;
  badgeOffset: string;
}

const stepsConfig: StepConfig[] = [
  {
    number: "01",
    title: "Discover",
    shortDescription: "Your lifestyle, aspirations and space.",
    image: "/images/process-step-1-new.jpg",
    photoAspect: "aspect-[4/3.1]",
    cardRotation: "-rotate-[3deg]",
    cardHoverRotation: "group-hover:-rotate-[1deg]",
    matRotation: "rotate-[4deg]",
    matBg: "bg-[#E2DAC8]",
    matBorder: "border-[#CFC5B1]",
    desktopTranslateY: "lg:translate-y-24",
    badgeOffset: "left-12 sm:left-14 -top-7",
  },
  {
    number: "02",
    title: "Define",
    shortDescription: "The brief, priorities and creative direction.",
    image: "/images/process-step-2-new.jpg",
    photoAspect: "aspect-[4/3.1]",
    cardRotation: "rotate-[1.5deg]",
    cardHoverRotation: "group-hover:rotate-[0deg]",
    matRotation: "-rotate-[3deg]",
    matBg: "bg-[#D9CEBA]",
    matBorder: "border-[#C5B9A4]",
    desktopTranslateY: "lg:translate-y-8",
    badgeOffset: "left-1/2 -translate-x-1/2 -top-7",
  },
  {
    number: "03",
    title: "Design",
    shortDescription: "Layouts, materials and lighting.",
    image: "/images/process-step-3-new.jpg",
    photoAspect: "aspect-[4/3.1]",
    cardRotation: "-rotate-[2deg]",
    cardHoverRotation: "group-hover:-rotate-[0.5deg]",
    matRotation: "rotate-[3deg]",
    matBg: "bg-[#D4CCBD]",
    matBorder: "border-[#BFB6A5]",
    desktopTranslateY: "lg:translate-y-28",
    badgeOffset: "left-14 sm:left-16 -top-7",
  },
  {
    number: "04",
    title: "Refine",
    shortDescription: "Every detail, thoughtfully resolved.",
    image: "/images/process-step-4-portrait.jpg",
    photoAspect: "aspect-[3.6/4.1]",
    cardRotation: "rotate-[3deg]",
    cardHoverRotation: "group-hover:rotate-[1.5deg]",
    matRotation: "-rotate-[3.5deg]",
    matBg: "bg-[#CBBBA0]",
    matBorder: "border-[#B6A589]",
    desktopTranslateY: "lg:translate-y-4",
    badgeOffset: "left-10 sm:left-12 -top-7",
  },
];

// Staggered Scroll Reveal Variants for 4 Cards
const cardsContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 55,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// Interactive 3D Tilt & Zoom Polaroid Card Component
function PolaroidCard({
  step,
  index,
  isActive,
  onSelect,
}: {
  step: StepConfig;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 22 });

  // Subtle interactive 3D tilt angles (-4.5deg to +4.5deg)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -10, scale: 1.025 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group cursor-pointer w-full max-w-[305px] xl:max-w-[315px] mx-auto"
      role="button"
      tabIndex={0}
      aria-label={`Step ${step.number}: ${step.title}`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect();
      }}
    >
      {/* Underlying Textured Backing Board (Linen, Travertine, Terrazzo, Cork) */}
      <div
        className={`absolute -inset-2.5 sm:-inset-3 rounded-[2px] shadow-sm pointer-events-none transition-transform duration-500 ${step.matBg} ${step.matBorder} border ${step.matRotation}`}
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18) 0%, rgba(0,0,0,0.04) 100%)`,
        }}
      />

      {/* The Polaroid Card Frame */}
      <div
        className={`relative bg-[#FAF9F6] p-3 sm:p-3.5 pb-4 sm:pb-5 rounded-[2px] border border-[#EBE6DD] transition-all duration-500 shadow-[0_16px_36px_rgba(41,39,34,0.12),0_4px_12px_rgba(41,39,34,0.06)] group-hover:shadow-[0_26px_54px_rgba(41,39,34,0.2)] ${step.cardRotation} ${step.cardHoverRotation}`}
      >
        {/* Photo Frame with Luxury Zoom Hover */}
        <div
          className={`relative ${step.photoAspect} w-full overflow-hidden rounded-[1px] bg-[#EAE5DC] shadow-[inset_0_1px_3px_rgba(0,0,0,0.08)] mb-3 sm:mb-3.5`}
        >
          <Image
            src={step.image}
            alt={step.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            sizes="(max-width: 640px) 280px, (max-width: 1024px) 45vw, 25vw"
            priority={index <= 1}
          />
        </div>

        {/* Caption & Action Arrow Area */}
        <div className="flex items-start justify-between gap-2.5 pt-0.5">
          <div className="min-w-0 pr-1">
            <h3 className="font-display text-xl sm:text-[1.3rem] text-charcoal font-medium leading-tight mb-1 tracking-tight">
              {step.title}
            </h3>
            <p className="text-charcoal/70 text-xs sm:text-[12.5px] leading-snug font-normal">
              {step.shortDescription}
            </p>
          </div>

          {/* Circular Action Arrow Button */}
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
              isActive
                ? "bg-charcoal text-ivory border-charcoal shadow-sm"
                : "border-charcoal/25 text-charcoal/70 group-hover:bg-charcoal group-hover:text-ivory group-hover:border-charcoal group-hover:scale-105"
            }`}
            aria-hidden="true"
          >
            <svg
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // 1. Line Animation Scroll Tracking (Draws line as user scrolls into section)
  const { scrollYProgress: lineScrollProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "center 32%"],
  });

  const pathLength = useSpring(lineScrollProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.001,
  });

  // 2. Parallax Scroll Tracking for Background Leaves
  const { scrollYProgress: foliageScrollProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Left olive branch parallax translation & rotation
  const leftLeavesY = useTransform(foliageScrollProgress, [0, 1], [-60, 80]);
  const leftLeavesRotate = useTransform(foliageScrollProgress, [0, 1], [6, 18]);

  // Bottom-right olive branch parallax translation & rotation
  const rightLeavesY = useTransform(foliageScrollProgress, [0, 1], [40, -50]);
  const rightLeavesRotate = useTransform(foliageScrollProgress, [0, 1], [-20, -10]);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-24 lg:py-28 bg-[#F7F5F0] text-charcoal select-none overflow-hidden"
    >
      {/* Atmospheric Ambient Gradients & Dappled Sunlight Overlays */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
        style={{
          backgroundImage: `
            radial-gradient(circle at 82% 16%, rgba(208, 194, 172, 0.5) 0%, transparent 55%),
            radial-gradient(circle at 12% 78%, rgba(222, 212, 194, 0.55) 0%, transparent 52%),
            radial-gradient(circle at 50% 50%, rgba(242, 237, 227, 0.4) 0%, transparent 70%)
          `,
        }}
      />

      {/* Decorative Botanical Foliage (Left Edge) with Parallax */}
      <motion.div
        style={{ y: leftLeavesY, rotate: leftLeavesRotate }}
        className="absolute -left-14 sm:-left-10 top-1/5 w-48 sm:w-64 md:w-80 aspect-square pointer-events-none select-none z-20 opacity-80"
      >
        <Image
          src="/images/olive-branch.png"
          alt=""
          fill
          className="object-contain"
          priority={false}
        />
      </motion.div>

      {/* Decorative Botanical Foliage (Bottom-Right Foreground Corner) with Parallax */}
      <motion.div
        style={{ y: rightLeavesY, rotate: rightLeavesRotate }}
        className="absolute -right-10 -bottom-24 sm:-right-8 sm:-bottom-28 w-44 sm:w-56 md:w-64 aspect-square pointer-events-none select-none z-10 opacity-55 blur-[1px]"
      >
        <Image
          src="/images/olive-branch.png"
          alt=""
          fill
          className="object-contain"
          priority={false}
        />
      </motion.div>

      <div className="container-wide relative z-20">
        {/* Top Header matching target design */}
        <div className="mb-12 sm:mb-16 lg:mb-18">
          {/* Badge Tag */}
          <div className="flex items-center gap-2.5 mb-2.5 sm:mb-3">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
              Our Approach
            </span>
            <span className="w-8 sm:w-12 h-[1px] bg-taupe/60 inline-block" />
          </div>

          {/* Main Headline */}
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.6rem] xl:text-[4rem] text-charcoal font-normal tracking-tight leading-[1.08] mb-3 sm:mb-4">
            <span>A thoughtful journey.</span>
            <br />
            <span>An extraordinary space.</span>
          </h2>

          {/* Subheading */}
          <p className="text-charcoal/75 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-normal">
            From first ideas to final details, shaped around you.
          </p>
        </div>

        {/* Main Undulating 4-Card Timeline Gallery */}
        <div className="relative w-full pb-4 lg:pb-6 min-h-[440px] lg:min-h-[490px]">
          {/* Continuous Curved Connecting Line (Desktop) with Scroll-Drawn Animation */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-[500px] pointer-events-none z-0 overflow-visible"
            viewBox="0 0 1300 500"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Base subtle guide path */}
            <path
              d="M -30,80 C 10,84 40,88 76,88 C 200,88 330,24 484,24 C 580,24 650,108 750,104 C 860,100 960,8 1067,8 C 1140,8 1220,24 1340,32"
              stroke="#8C7A6B"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              className="opacity-30"
            />
            {/* Dynamic scroll-drawn architectural curved stroke */}
            <motion.path
              d="M -30,80 C 10,84 40,88 76,88 C 200,88 330,24 484,24 C 580,24 650,108 750,104 C 860,100 960,8 1067,8 C 1140,8 1220,24 1340,32"
              stroke="#8C7A6B"
              strokeWidth="1.75"
              strokeLinecap="round"
              style={{ pathLength }}
              className="opacity-80"
            />
          </svg>

          {/* 4 Polaroid Cards Grid with Staggered Scroll Reveal */}
          <motion.div
            variants={cardsContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-5 xl:gap-8 items-start relative z-10"
          >
            {stepsConfig.map((step, index) => {
              const isActive = index === activeStep;

              return (
                <motion.div
                  key={step.number}
                  variants={cardItemVariants}
                  className={`relative flex flex-col transition-transform duration-500 ${step.desktopTranslateY}`}
                  onMouseEnter={() => setActiveStep(index)}
                  onClick={() => setActiveStep(index)}
                >
                  {/* Step Number Circle Badge on the curve */}
                  <div
                    className={`absolute z-30 ${step.badgeOffset} pointer-events-none`}
                  >
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center font-display text-xs sm:text-[13px] font-medium shadow-sm transition-all duration-300 ${
                        isActive
                          ? "border-[#8C7A6B] bg-[#FAF8F5] text-charcoal scale-110 shadow-md ring-2 ring-[#8C7A6B]/20"
                          : "border-[#8C7A6B]/60 bg-[#FAF8F5]/95 text-charcoal/80"
                      }`}
                    >
                      {step.number}
                    </div>
                  </div>

                  {/* Card Container with 3D Tilt & Zoom */}
                  <PolaroidCard
                    step={step}
                    index={index}
                    isActive={isActive}
                    onSelect={() => setActiveStep(index)}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Bar matching target mockup */}
        <div className="relative z-30 flex items-center justify-between border-t border-beige/70 pt-5 sm:pt-6 mt-6 sm:mt-8 shrink-0 flex-wrap gap-4">
          {/* Brand Philosophy Left Text */}
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-taupe font-medium">
            Thoughtful at every step
          </span>

          {/* Right Group: Step Indicator Line with Dots + CTA Button */}
          <div className="flex items-center gap-6 sm:gap-8">
            {/* 4-Step Progress Indicator Dots */}
            <div className="flex items-center">
              <div className="w-5 sm:w-8 h-[1px] bg-taupe/40" />
              {stepsConfig.map((step, idx) => {
                const isCurrent = idx === activeStep;
                return (
                  <div key={step.number} className="flex items-center">
                    <button
                      onClick={() => setActiveStep(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border cursor-pointer ${
                        isCurrent
                          ? "bg-[#8C7A6B] border-[#8C7A6B] scale-125 shadow-sm"
                          : "bg-transparent border-[#8C7A6B]/50 hover:border-[#8C7A6B] hover:scale-110"
                      }`}
                      aria-label={`Go to step ${step.number}`}
                    />
                    {idx < stepsConfig.length - 1 && (
                      <div className="w-6 sm:w-9 h-[1px] bg-taupe/40" />
                    )}
                  </div>
                );
              })}
              <div className="w-5 sm:w-8 h-[1px] bg-taupe/40" />
            </div>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-charcoal text-ivory text-xs sm:text-[13px] tracking-wide px-5 sm:px-6 py-2.5 sm:py-3 hover:bg-bronze transition-colors duration-200 rounded-full"
            >
              Begin your project
              <span aria-hidden="true">&#8599;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
