"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { SectionLabel } from "@/components/SectionLabel";

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // Track scroll progress as user scrolls down from hero into intro section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  // Float down from above: starts at -90px and smoothly settles to 0px in its exact position
  const rawTextY = useTransform(scrollYProgress, [0, 0.95], [-90, 0]);
  const textFloatY = useSpring(rawTextY, {
    stiffness: 85,
    damping: 22,
    mass: 0.75,
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [0.15, 1]);

  // Subtle complementary image motion for editorial depth
  const rawImageY = useTransform(scrollYProgress, [0, 0.95], [35, 0]);
  const imageFloatY = useSpring(rawImageY, {
    stiffness: 85,
    damping: 22,
    mass: 0.75,
  });

  return (
    <section ref={sectionRef} className="py-24 lg:py-36 overflow-hidden">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column — floats down from above and locks into its exact position */}
          <motion.div
            style={{ y: textFloatY, opacity: textOpacity }}
            className="lg:col-span-5 order-2 lg:order-1 will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionLabel>The Studio</SectionLabel>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="heading-lg mt-5 mb-6"
            >
              Where intention
              <br />
              meets artistry
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-charcoal/70 leading-relaxed mb-4 text-base lg:text-[17px]"
            >
              Quintessence Atelier is an interior design studio devoted to
              creating spaces that feel both considered and alive. We believe
              that thoughtful design begins with deep listening — understanding
              how a space will be inhabited, what memories it should hold,
              and how light and material can shape everyday experience.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-charcoal/70 leading-relaxed mb-8 text-base lg:text-[17px]"
            >
              Every project is an opportunity to balance beauty with purpose,
              crafting environments that are as functional as they are
              inspiring.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: -15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm tracking-wide text-charcoal link-underline group font-medium"
              >
                Learn about our studio
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Image Column — offset with soft depth */}
          <motion.div
            style={{ y: imageFloatY }}
            className="lg:col-span-7 order-1 lg:order-2 will-change-transform lg:pl-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] img-zoom rounded-sm overflow-hidden shadow-[0_16px_40px_rgba(41,39,34,0.06)]"
            >
              <Image
                src="/images/studio-about.jpg"
                alt="Interior design studio workspace with material samples and mood boards"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
