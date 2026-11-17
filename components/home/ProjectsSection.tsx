"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useTransform,
  useSpring,
} from "framer-motion";
import { getFeaturedProjects, type Project } from "@/lib/data";

export function ProjectsSection() {
  const featured = getFeaturedProjects().slice(0, 5);
  const total = featured.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentProject: Project = featured[currentIndex] || featured[0];
  const nextIndex = (currentIndex + 1) % total;
  const nextProject: Project = featured[nextIndex] || featured[0];
  const afterNextIndex = (currentIndex + 2) % total;
  const afterNextProject: Project = featured[afterNextIndex] || featured[0];
  const thirdNextIndex = (currentIndex + 3) % total;
  const thirdNextProject: Project = featured[thirdNextIndex] || featured[0];

  // Scroll tracking across the pinned multi-screen height container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth scroll-driven parallax for the right-side card stack
  const stackParallaxY = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const smoothStackY = useSpring(stackParallaxY, {
    stiffness: 140,
    damping: 22,
    mass: 0.6,
  });

  // Listen to scroll progress and smoothly switch slides as user scrolls down
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Reserve the final 12% of the scroll track as a comfortable resting buffer for the last slide
    const activeProgress = Math.min(1, latest / 0.88);
    const targetIdx = Math.min(
      total - 1,
      Math.max(0, Math.floor(activeProgress * total))
    );

    if (targetIdx !== currentIndex) {
      setDirection(targetIdx > currentIndex ? 1 : -1);
      setCurrentIndex(targetIdx);
    }
  });

  // Smooth programmatic scroll when clicking next/prev or next card
  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      if (!containerRef.current) {
        setCurrentIndex(targetIdx);
        return;
      }

      setDirection(targetIdx > currentIndex ? 1 : -1);
      setCurrentIndex(targetIdx);

      const rect = containerRef.current.getBoundingClientRect();
      const currentScrollY = window.scrollY;
      const containerTop = currentScrollY + rect.top;
      const scrollableDistance =
        containerRef.current.offsetHeight - window.innerHeight;

      if (scrollableDistance > 0) {
        // Scroll to the midpoint of the targeted segment
        const targetRatio = ((targetIdx + 0.5) / total) * 0.88;
        const targetScroll = containerTop + targetRatio * scrollableDistance;

        window.scrollTo({
          top: targetScroll,
          behavior: "smooth",
        });
      }
    },
    [currentIndex, total]
  );

  const handleNext = useCallback(() => {
    const next = (currentIndex + 1) % total;
    scrollToSlide(next);
  }, [currentIndex, total, scrollToSlide]);

  const handlePrev = useCallback(() => {
    const prev = (currentIndex - 1 + total) % total;
    scrollToSlide(prev);
  }, [currentIndex, total, scrollToSlide]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  const formattedCurrent = String(currentIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");
  const formattedNext = String(nextIndex + 1).padStart(2, "0");

  // Stacking and overlapping variants for the right-side upcoming card stack
  const rightStackVariants = {
    enter: (dir: number) => ({
      y: dir > 0 ? 60 : -60,
      x: dir > 0 ? 16 : -16,
      opacity: 0,
      scale: 0.93,
      rotate: dir > 0 ? 1.8 : -1.8,
      zIndex: 30,
    }),
    center: {
      y: 0,
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      zIndex: 30,
      transition: {
        duration: 0.72,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: (dir: number) => ({
      y: dir > 0 ? -45 : 45,
      x: dir > 0 ? -14 : 14,
      opacity: 0.2,
      scale: 0.91,
      rotate: dir > 0 ? -1.8 : 1.8,
      zIndex: 15,
      transition: {
        duration: 0.52,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  // Stacking and overlapping variants for the center focal photo
  const centerStackVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 70 : -70,
      y: dir > 0 ? 14 : -14,
      opacity: 0,
      scale: 0.96,
      zIndex: 20,
    }),
    center: {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      zIndex: 20,
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -35 : 35,
      opacity: 0.25,
      scale: 0.94,
      zIndex: 10,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  const textVariants = {
    enter: (dir: number) => ({
      y: dir > 0 ? 25 : -25,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: (dir: number) => ({
      y: dir > 0 ? -25 : 25,
      opacity: 0,
      transition: {
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  return (
    // Outer scroll track container: height creates scroll space so user scrolling changes slides
    <section
      ref={containerRef}
      className="relative h-[320vh] bg-ivory select-none"
    >
      {/* Sticky viewport: remains fixed on screen while user scrolls through all projects */}
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-between pt-16 sm:pt-18 lg:pt-20 pb-5 sm:pb-6 overflow-hidden">
        <div className="container-wide w-full flex flex-col justify-between h-full">
          {/* Top Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-beige/60 pb-3 sm:pb-4 mb-3 sm:mb-4 shrink-0 gap-3">
            <div className="max-w-3xl">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-taupe font-medium block mb-1.5">
                The Portfolio
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] text-charcoal font-normal tracking-tight mb-2 leading-tight">
                A considered way of life
              </h2>
              <p className="text-charcoal/75 text-xs sm:text-[13.5px] leading-relaxed max-w-2xl font-normal">
                Browse through residential interiors, commercial interiors and 3D visualisation work that combines intelligent planning, evocative materiality and well resolved detailing.
              </p>
              <p className="text-charcoal/60 text-xs sm:text-[12.5px] leading-relaxed mt-1 font-normal">
                Each project has its own brief and is designed through a specific design process.
              </p>
            </div>

            <Link
              href="/projects"
              className="text-xs sm:text-sm text-charcoal underline underline-offset-4 decoration-charcoal/50 hover:text-bronze hover:decoration-bronze transition-colors tracking-wide shrink-0 font-normal self-start md:self-end"
            >
              View All Projects
            </Link>
          </div>

          {/* Center Main Showcase Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center my-auto py-2">
            {/* Left Column: Project Details & Numeral */}
            <div className="lg:col-span-3 order-2 lg:order-1">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentProject.slug}
                  custom={direction}
                  variants={textVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="flex flex-col justify-center"
                >
                  {/* Huge Numeral */}
                  <span className="font-display text-6xl sm:text-7xl lg:text-[5.5rem] text-taupe/40 font-light leading-none mb-2.5 block">
                    {formattedCurrent}
                  </span>

                  {/* Category */}
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-charcoal/70 font-medium mb-2 block">
                    {currentProject.category}
                  </span>

                  {/* Project Title */}
                  <h3 className="font-display text-xl sm:text-2xl lg:text-3xl text-charcoal font-normal mb-2.5 leading-snug">
                    {currentProject.title}
                  </h3>

                  {/* Subtitle / Details */}
                  <p className="text-charcoal/70 text-xs sm:text-sm leading-relaxed mb-5 max-w-xs font-normal">
                    {currentProject.subtitle || currentProject.description}
                  </p>

                  {/* Explore Link */}
                  <Link
                    href={`/projects/${currentProject.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-charcoal underline underline-offset-4 decoration-charcoal/60 hover:text-bronze hover:decoration-bronze transition-colors font-normal w-fit"
                  >
                    Explore project &#8599;
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Center Column: Main Focal Photo with Overlapping Stacking Transition */}
            <div className="lg:col-span-6 order-1 lg:order-2 relative">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] overflow-hidden bg-beige/30 shadow-[0_12px_36px_rgba(41,39,34,0.06)] border border-beige/60">
                <AnimatePresence mode="popLayout" custom={direction}>
                  <motion.div
                    key={currentProject.slug}
                    custom={direction}
                    variants={centerStackVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 w-full h-full shadow-[0_-14px_36px_rgba(41,39,34,0.14)]"
                  >
                    <Link
                      href={`/projects/${currentProject.slug}`}
                      className="relative block w-full h-full group"
                    >
                      <Image
                        src={currentProject.coverImage}
                        alt={currentProject.coverAlt || currentProject.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-103"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Overlapping Floating Inset Detail Card on Bottom-Left */}
              <div className="absolute -left-2 sm:-left-6 -bottom-4 sm:-bottom-6 z-30 w-[100px] sm:w-[135px] lg:w-[155px] aspect-square bg-white p-1 sm:p-1.5 shadow-[0_10px_28px_rgba(41,39,34,0.12)] border border-white/90">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProject.detailImage || currentProject.slug}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.45 }}
                    className="relative w-full h-full overflow-hidden bg-beige/40"
                  >
                    <Image
                      src={
                        currentProject.detailImage ||
                        currentProject.gallery[0]?.src ||
                        currentProject.coverImage
                      }
                      alt="Artisanal detail close-up"
                      fill
                      className="object-cover"
                      sizes="155px"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column: Stacked & Overlapping Project Cards Deck with Smooth Scroll Animation */}
            <div className="lg:col-span-3 order-3 hidden lg:block">
              <motion.div
                style={{ y: smoothStackY }}
                onClick={handleNext}
                className="cursor-pointer group flex flex-col justify-center select-none"
                role="button"
                tabIndex={0}
                aria-label={`Next project: ${nextProject.title}. Click to view next project.`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleNext();
                }}
              >
                {/* 3D Stack Deck Container */}
                <div className="relative aspect-[3/4] max-h-[340px]">
                  {/* Layer 3: Deep Stack Card (3rd upcoming in deck) */}
                  <div
                    className="absolute inset-0 rounded-[2px] overflow-hidden bg-beige/60 border border-beige/80 pointer-events-none transition-transform duration-500 ease-out shadow-[0_8px_20px_rgba(41,39,34,0.08)]"
                    style={{
                      transform: "translate3d(18px, -14px, 0) scale(0.90)",
                      opacity: 0.35,
                      zIndex: 5,
                    }}
                  >
                    <Image
                      src={thirdNextProject.coverImage}
                      alt={thirdNextProject.title}
                      fill
                      className="object-cover grayscale-[30%] opacity-70"
                      sizes="25vw"
                    />
                    <div className="absolute inset-0 bg-ivory/30" />
                  </div>

                  {/* Layer 2: Mid Stack Card (2nd upcoming, behind front card) */}
                  <div
                    className="absolute inset-0 rounded-[2px] overflow-hidden bg-beige/50 border border-beige/70 pointer-events-none transition-transform duration-500 ease-out shadow-[0_12px_28px_rgba(41,39,34,0.12)] group-hover:translate-x-3.5 group-hover:-translate-y-2.5"
                    style={{
                      transform: "translate3d(9px, -7px, 0) scale(0.95)",
                      opacity: 0.65,
                      zIndex: 10,
                    }}
                  >
                    <Image
                      src={afterNextProject.coverImage}
                      alt={afterNextProject.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-103"
                      sizes="25vw"
                    />
                    <div className="absolute inset-0 bg-charcoal/10" />
                  </div>

                  {/* Layer 1: Front Active Card with Smooth Stacking & Overlapping Animation */}
                  <AnimatePresence mode="popLayout" custom={direction}>
                    <motion.div
                      key={nextProject.slug}
                      custom={direction}
                      variants={rightStackVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0 rounded-[2px] overflow-hidden bg-beige/40 shadow-[0_-12px_30px_rgba(41,39,34,0.12),0_18px_40px_rgba(41,39,34,0.16)] border border-beige/80 transition-shadow duration-300 group-hover:shadow-[0_-14px_36px_rgba(41,39,34,0.18),0_24px_50px_rgba(41,39,34,0.22)]"
                    >
                      <Image
                        src={nextProject.coverImage}
                        alt={nextProject.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="25vw"
                      />
                      <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/0 transition-colors duration-300" />

                      {/* Editorial subtle badge */}
                      <div className="absolute top-2.5 left-2.5 bg-ivory/90 backdrop-blur-sm px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] text-charcoal/80 font-medium">
                        Next &bull; {formattedNext}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Next Project Caption with animated slide */}
                <div className="pt-3 relative overflow-hidden h-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={nextProject.slug}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="flex items-center justify-between text-xs text-charcoal/75 group-hover:text-charcoal transition-colors font-normal tracking-wide"
                    >
                      <span className="truncate pr-2">
                        {formattedNext} &mdash; {nextProject.title}
                      </span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1 shrink-0">
                        &rarr;
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Bar: Slide Counter, Progress Line & Circular Buttons */}
          <div className="pt-4 sm:pt-6 border-t border-beige/60 flex items-center justify-between shrink-0">
            {/* Left: Counter & Progress Line */}
            <div>
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="font-mono text-xs sm:text-sm text-charcoal/80 font-medium">
                  {formattedCurrent} / {formattedTotal}
                </span>

                {/* Animated Progress Line */}
                <div className="w-24 sm:w-40 lg:w-56 h-[2px] bg-beige relative overflow-hidden rounded-full">
                  <motion.div
                    className="absolute top-0 bottom-0 left-0 bg-charcoal"
                    animate={{
                      width: `${((currentIndex + 1) / total) * 100}%`,
                    }}
                    transition={{
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1] as const,
                    }}
                  />
                </div>
              </div>

              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-taupe font-medium block mt-1.5">
                Spaces designed to be lived in
              </span>
            </div>

            {/* Right: Circular Navigation Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                aria-label="Previous project"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-charcoal/30 flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-ivory hover:border-charcoal transition-all duration-200 cursor-pointer active:scale-95"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
              </button>

              <button
                onClick={handleNext}
                aria-label="Next project"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-charcoal/30 flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-ivory hover:border-charcoal transition-all duration-200 cursor-pointer active:scale-95"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
