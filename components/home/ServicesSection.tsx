"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

interface HomeServiceItem {
  number: string;
  title: string;
  description: string;
  slug: string;
  image: string;
}

const displayServices: HomeServiceItem[] = [
  {
    number: "01",
    title: "Home Interior Design",
    description: "Bespoke interiors designed to enhance each client's way of life, comfort and daily habits.",
    slug: "residential-interior-design",
    image: "/images/service-interior-design.jpg",
  },
  {
    number: "02",
    title: "Commercial Interior Design",
    description: "Designed commercial spaces that communicate the essence of a brand and enhance the well-being of those in them.",
    slug: "commercial-interior-design",
    image: "/images/project-commercial.jpg",
  },
  {
    number: "03",
    title: "Space Planning and Layout Design",
    description: "Well-designed plans keeping movement, functionality, scale, and space in mind.",
    slug: "space-planning-layout-design",
    image: "/images/service-space-planning.jpg",
  },
  {
    number: "04",
    title: "3D Interior Visualisation and Rendering",
    description: "Beautiful graphical art that clearly shows the relationship between space, materials, furniture and lighting.",
    slug: "3d-interior-visualisation-rendering",
    image: "/images/hero-living-room-exact.jpg",
  },
  {
    number: "05",
    title: "Furniture Design & Custom Furniture Detailing",
    description: "Concepts of furniture and built-in features grew out of the shape and spirit of the room.",
    slug: "furniture-design-custom-detailing",
    image: "/images/detail-travertine-table.jpg",
  },
];

export function ServicesSection() {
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
          {/* Top Header Row matching Google Doc */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-beige/60 pb-3 sm:pb-4 mb-3 sm:mb-4 shrink-0 gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1 sm:mb-1.5">
                <span className="w-5 sm:w-7 h-[1px] bg-taupe/60 inline-block" />
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-taupe font-medium">
                  Our Expertise
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-[2.75rem] text-charcoal font-normal tracking-tight leading-[1.08]">
                <span>Spaces Imagined.</span>
                <br />
                <span>Details Considered.</span>
              </h2>
            </div>

            <div className="mt-2 md:mt-0 flex flex-col md:items-end text-left md:text-right max-w-md">
              <p className="text-charcoal/75 text-xs sm:text-[13px] mb-2 leading-relaxed font-normal">
                We collaborate within the realms of interior design, spatial planning, furniture detailing and 3D visualisation to assist and convert preliminary concepts into defined design directions.
              </p>
              <Link
                href="/services"
                className="text-xs sm:text-[13px] text-charcoal underline underline-offset-4 decoration-charcoal/60 hover:text-bronze hover:decoration-bronze transition-colors tracking-wide font-normal"
              >
                View All 14 Services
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
                          {service.description}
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
        </div>
      </div>
    </section>
  );
}
