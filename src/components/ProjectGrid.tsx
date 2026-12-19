"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import ProjectModal from "./ProjectModal";
import SiteImage from "./SiteImage";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  // Touch devices have no hover, and iOS Safari only honours :active on
  // elements that carry a touch listener, so drive the press state ourselves.
  const [touched, setTouched] = useState<string | null>(null);

  if (projects.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {projects.map((project, i) => (
          <motion.button
            key={project.id}
            type="button"
            onClick={() => setActive(project)}
            onTouchStart={() => setTouched(project.id)}
            onTouchEnd={() => setTouched(null)}
            onTouchCancel={() => setTouched(null)}
            initial={{ opacity: 0, y: 60, clipPath: "inset(30% 0% 0% 0% round 24px)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.9, delay: (i % 4) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="group relative flex h-full flex-col rounded-3xl glass overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {/* The card's own overflow clip is unreliable here: .glass adds a
                backdrop-filter, and compositing can drop the parent's rounded
                clip in Chrome/Edge, squaring off the image's top corners. So
                the image box carries its own matching radius. */}
            <div className="relative aspect-[4/3] shrink-0 overflow-hidden rounded-t-3xl">
              {project.images[0] ? (
                <motion.div
                  initial={{ scale: 1.3 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 1.4, delay: (i % 4) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full"
                >
                  <SiteImage
                    src={project.images[0]}
                    alt={project.title}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    maxWidth={960}
                    className={`block h-full w-full object-cover object-center transition-[transform,filter] duration-700 group-hover:grayscale-0 group-hover:scale-110 ${
                      touched === project.id ? "grayscale-0" : "grayscale"
                    }`}
                  />
                </motion.div>
              ) : (
                <div
                  className={`h-full w-full bg-gradient-to-br from-accent/20 to-accent-2/20 transition-[filter] duration-700 group-hover:grayscale-0 ${
                    touched === project.id ? "grayscale-0" : "grayscale"
                  }`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute top-4 left-4 rounded-full glass-strong px-3 py-1 text-[11px] font-medium tracking-wide text-ink">
                {project.category}
              </div>
              <div className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full glass-strong opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                <ArrowUpRight size={18} />
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-base font-semibold text-ink line-clamp-1">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted line-clamp-2">
                {project.summary}
              </p>
              <div className="mt-auto pt-3 flex items-center gap-3 text-xs text-ink-muted">
                <span className="truncate">{project.location}</span>
                <span className="h-1 w-1 shrink-0 rounded-full bg-ink-muted/50" />
                <span className="shrink-0">{project.year}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
