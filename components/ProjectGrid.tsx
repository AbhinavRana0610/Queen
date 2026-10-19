"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/data";

interface ProjectGridProps {
  projects: Project[];
  categories: string[];
}

export function ProjectGrid({ projects, categories }: ProjectGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Filter buttons */}
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-3 mb-12">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-sm tracking-wide transition-all duration-300 rounded-full ${
                activeCategory === cat
                  ? "bg-charcoal text-ivory shadow-sm"
                  : "bg-beige/50 text-charcoal/60 hover:bg-beige hover:text-charcoal"
              }`}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] img-zoom rounded-sm overflow-hidden bg-[#EAE5DC]">
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-all duration-500" />
                  
                  {/* Status Overlay Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] uppercase tracking-wider font-mono rounded-[2px] backdrop-blur-md shadow-sm border ${
                        project.status === "ongoing"
                          ? "bg-[#292722]/85 text-amber-200 border-amber-300/30"
                          : project.status === "concept"
                          ? "bg-[#292722]/85 text-ivory border-white/20"
                          : "bg-[#FAF8F5]/90 text-charcoal border-beige/80"
                      }`}
                    >
                      {project.status === "ongoing" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      )}
                      {project.statusLabel || (project.status === "ongoing" ? "Ongoing Project" : "Completed Project")}
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between mt-4 gap-4">
                  <div>
                    <h3 className="font-display text-xl lg:text-2xl text-charcoal group-hover:text-bronze transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-charcoal/50 mt-1">
                      {project.category}
                      {project.year && ` · ${project.year}`}
                    </p>
                  </div>
                  {project.status === "ongoing" && (
                    <span className="badge-ongoing mt-1">In Progress</span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <p className="text-charcoal/40 text-center py-20">
          No projects in this category yet.
        </p>
      )}
    </>
  );
}
