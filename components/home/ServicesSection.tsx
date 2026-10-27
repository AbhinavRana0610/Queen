"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { featuredServices } from "@/lib/data";

export function ServicesSection() {
  const displayServices = featuredServices;
  const total = displayServices.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll tracking across the pinned multi-screen height container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Listen to scroll progress and smoothly expand panels 1-by-1 as user scrolls down
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Reserve the final 12% of the scroll track as a comfortable resting buffer for the 5th service
    // so it doesn't immediately scroll out of view when active
    const activeProgress = Math.min(1, latest / 0.88);
    const targetIdx = Math.min(
      total - 1,
      Math.max(0, Math.floor(activeProgress * total))
    );

    if (targetIdx !== activeIndex) {
      setActiveIndex(targetIdx);
    }
  });

  // Smooth programmatic scroll when clicking a column
  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      setActiveIndex(targetIdx);

      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const currentScrollY = window.scrollY;
      const containerTop = currentScrollY + rect.top;
      const scrollableDistance =
        containerRef.current.offsetHeight - window.innerHeight;

      if (scrollableDistance > 0) {
        const targetRatio = ((targetIdx + 0.5) / total) * 0.88;
        const targetScroll = containerTop + targetRatio * scrollableDistance;

        window.scrollTo({
          top: targetScroll,
          behavior: "smooth",
        });
      }
    },
    [total]
  );

  // Keyboard navigation support (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        const next = (activeIndex + 1) % total;
        scrollToSlide(next);
      }
      if (e.key === "ArrowLeft") {
        const prev = (activeIndex - 1 + total) % total;
        scrollToSlide(prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, total, scrollToSlide]);

  return (
    // Outer scroll track container: height provides scroll distance so scrolling expands panels 1 by 1
    <section
      ref={containerRef}
      className="relative h-[320vh] bg-ivory select-none"
    >
      {/* Sticky viewport: remains fixed while user scrolls through the 5 services */}
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-between pt-14 sm:pt-16 pb-4 sm:pb-5 overflow-hidden">
        <div className="container-wide w-full flex flex-col justify-between h-full">
          {/* Top Header Row matching mockup */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-beige/60 pb-2.5 sm:pb-3 mb-2 shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-1 sm:mb-1.5">
                <span className="w-5 sm:w-7 h-[1px] bg-taupe/60 inline-block" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                  Our Expertise
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-[2.75rem] text-charcoal font-normal tracking-tight leading-[1.08]">
                <span>Spaces imagined.</span>
                <br />
                <span>Details considered.</span>
              </h2>
            </div>

            <div className="mt-2 md:mt-0 flex flex-col md:items-end text-left md:text-right">
              <p className="text-charcoal/75 text-xs sm:text-[13px] max-w-xs mb-1 sm:mb-1.5 leading-relaxed font-normal">
                Thoughtful design, tailored
                <br className="hidden sm:inline" />
                {" "}to the way you live.
              </p>
              <Link
                href="/services"
                className="text-xs sm:text-[13px] text-charcoal underline underline-offset-4 decoration-charcoal/60 hover:text-bronze hover:decoration-bronze transition-colors tracking-wide font-normal"
              >
                Explore all 14 services &#8599;
              </Link>
            </div>
          </div>

          {/* Center Main Columns Gallery: Horizontal Expanding Panels */}
          <div className="w-full flex-1 min-h-0 max-h-[520px] flex flex-col md:flex-row gap-2 sm:gap-2.5 items-stretch my-auto overflow-hidden">
            {displayServices.map((service, index) => {
              const isActive = index === activeIndex;

              return (
                <motion.div
                  key={service.slug}
                  onClick={() => scrollToSlide(index)}
                  animate={{
                    flex: isActive ? 4.2 : 1,
                  }}
                  transition={{
                    duration: 0.65,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  className="relative overflow-hidden cursor-pointer group rounded-[2px] shadow-[0_8px_24px_rgba(41,39,34,0.06)] border border-beige/60"
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  aria-label={`${service.number} ${service.title}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") scrollToSlide(index);
                  }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0 w-full h-full">
                    <Image
                      src={service.image || "/images/service-interior-design.jpg"}
                      alt={service.title}
                      fill
                      className={`object-cover transition-transform duration-1000 ${
                        isActive ? "scale-105" : "scale-100 group-hover:scale-105"
                      }`}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      priority={index <= 1}
                    />
                    {/* Dark gradient overlay */}
                    <div
                      className={`absolute inset-0 transition-colors duration-500 ${
                        isActive
                          ? "bg-gradient-to-t from-black/85 via-black/35 to-black/10"
                          : "bg-black/40 group-hover:bg-black/25"
                      }`}
                    />
                  </div>

                  {/* Top-left number always visible */}
                  <div className="absolute top-3.5 sm:top-5 left-3.5 sm:left-5 z-20 pointer-events-none">
                    <span className="font-mono text-xs sm:text-sm text-ivory/85 font-normal tracking-wider">
                      {service.number}
                    </span>
                  </div>

                  {/* Expanded Content View (Active Column) */}
                  {isActive ? (
                    <motion.div
                      key={`expanded-${service.slug}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.45, delay: 0.12 }}
                      className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-7 z-20 flex items-end justify-between gap-4"
                    >
                      <div className="max-w-md">
                        <span className="font-mono text-[11px] sm:text-xs text-ivory/70 font-light block mb-1">
                          {service.number}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl lg:text-3xl xl:text-4xl text-ivory font-normal leading-tight mb-1.5 tracking-tight">
                          {service.title}
                        </h3>
                        <p className="text-ivory/85 text-xs sm:text-sm leading-relaxed max-w-sm font-normal line-clamp-2">
                          {service.shortDescription || service.description}
                        </p>
                      </div>

                      {/* Circular Action Button */}
                      <Link
                        href={`/services#${service.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${service.title} service`}
                        className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-white/60 flex items-center justify-center text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory transition-all duration-300 shrink-0 cursor-pointer shadow-sm"
                      >
                        <span className="text-sm sm:text-base font-light" aria-hidden="true">
                          &rarr;
                        </span>
                      </Link>
                    </motion.div>
                  ) : (
                    /* Collapsed Strip View (Inactive Column) */
                    <motion.div
                      key={`collapsed-${service.slug}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-end p-3 sm:p-4"
                    >
                      {/* Vertical Title running upwards on desktop, horizontal on mobile */}
                      <div className="w-full flex md:justify-center pb-2">
                        <span
                          className="font-display text-xs sm:text-sm md:text-base lg:text-lg text-ivory/90 font-normal tracking-wide whitespace-nowrap select-none md:[writing-mode:vertical-rl] md:rotate-180"
                        >
                          {service.title}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Bar matching mockup */}
          <div className="flex items-center justify-between border-t border-beige/60 pt-3 sm:pt-4 mt-2 sm:mt-3 shrink-0">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-taupe font-medium">
              Designed around you
            </span>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-charcoal text-ivory text-xs sm:text-[13px] tracking-wide px-4 sm:px-5 py-2 sm:py-2.5 hover:bg-bronze transition-colors duration-200 rounded-full"
            >
              Discuss your project
              <span aria-hidden="true">&#8599;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
