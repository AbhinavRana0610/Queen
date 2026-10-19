"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CtaSection } from "@/components/home/CtaSection";

gsap.registerPlugin(ScrollTrigger);

export function StackedSections() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Initialize Lenis for buttery-smooth luxury scrolling
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    const updateScrollTrigger = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", updateScrollTrigger);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    // 2. Set up GSAP Stacking & Overlapping Animation across all sections
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".gsap-stack-section");

      // Pin the Hero section so IntroSection smoothly slides up and stacks on top of it
      if (sections[0] && sections[1]) {
        ScrollTrigger.create({
          trigger: sections[0],
          start: "top top",
          endTrigger: sections[1],
          end: "top top",
          pin: true,
          pinSpacing: false,
        });
      }

      // Stacking & Overlap effect for each consecutive section
      sections.forEach((section, index) => {
        if (index === sections.length - 1) return; // Last section doesn't get overlapped

        const nextSection = sections[index + 1];
        const innerContent =
          section.querySelector<HTMLElement>(".gsap-stack-inner") || section;

        // As nextSection scrolls into view, the current section scales down and dims into the background
        gsap.to(innerContent, {
          scale: 0.93,
          opacity: 0.6,
          y: -50,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: nextSection,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-ivory">
      {/* 1. Hero Section — Base Layer */}
      <div className="gsap-stack-section relative z-10 w-full overflow-hidden">
        <div className="gsap-stack-inner will-change-transform">
          <HeroSection />
        </div>
      </div>

      {/* 2. Intro Section — Stacks over Hero */}
      <div className="gsap-stack-section relative z-20 w-full bg-ivory shadow-[0_-24px_50px_rgba(41,39,34,0.12)] border-t border-beige/60">
        <div className="gsap-stack-inner will-change-transform">
          <IntroSection />
        </div>
      </div>

      {/* 3. Projects Section — Stacks over Intro */}
      <div className="gsap-stack-section relative z-30 w-full bg-ivory shadow-[0_-24px_50px_rgba(41,39,34,0.12)] border-t border-beige/60">
        <div className="gsap-stack-inner will-change-transform">
          <ProjectsSection />
        </div>
      </div>

      {/* 4. Services Section — Stacks over Projects */}
      <div className="gsap-stack-section relative z-40 w-full bg-ivory shadow-[0_-24px_50px_rgba(41,39,34,0.12)] border-t border-beige/60">
        <div className="gsap-stack-inner will-change-transform">
          <ServicesSection />
        </div>
      </div>

      {/* 5. Process Section — Stacks over Services */}
      <div className="gsap-stack-section relative z-50 w-full bg-ivory shadow-[0_-24px_50px_rgba(41,39,34,0.12)] border-t border-beige/60">
        <div className="gsap-stack-inner will-change-transform">
          <ProcessSection />
        </div>
      </div>

      {/* 6. CTA Section — Full Photographic Slab Stacks over Process */}
      <div className="gsap-stack-section relative z-[60] w-full bg-charcoal shadow-[0_-30px_60px_rgba(0,0,0,0.4)]">
        <div className="gsap-stack-inner will-change-transform">
          <CtaSection />
        </div>
      </div>
    </div>
  );
}
