"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data";
import { Project } from "@/types";

const statusColors: Record<string, string> = {
  Live: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  "In Development": "bg-orange-500/10 border-orange-500/20 text-orange-400",
  Upcoming: "bg-gray-500/10 border-gray-500/20 text-gray-400",
};

const filterTabs = ["All", "Live", "In Development"] as const;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<typeof filterTabs[number]>("All");

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter((p: Project) => p.status === activeFilter);

  return (
    <section id="projects" className="bg-black py-32 px-6 relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-fuchsia-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-violet-500 text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            My Work
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Featured Projects
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-16">
          <div className="flex gap-2 p-1.5 bg-white/5 rounded-xl border border-white/5 backdrop-blur-md">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`relative px-5 py-2.5 text-xs md:text-sm font-bold rounded-lg transition-colors duration-300 ${
                  activeFilter === tab ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {activeFilter === tab && (
                  <motion.div
                    layoutId="activeProjectsFilter"
                    className="absolute inset-0 bg-violet-600 rounded-lg border border-violet-500/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="group relative glass-panel glass-panel-hover rounded-2xl p-8 flex flex-col gap-6"
              >
                {/* Floating Glow Corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-violet-500/10 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Top Row */}
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 bg-violet-600/15 border border-violet-500/20 rounded-xl flex items-center justify-center text-xl shadow-inner group-hover:bg-violet-600/25 transition-all duration-300">
                    💻
                  </div>
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full border ${statusColors[project.status]}`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed min-h-[60px]">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {project.tech.map((tech: string) => (
                    <span
                      key={tech}
                      className="bg-white/5 border border-white/5 rounded-lg px-2.5 py-1.5 text-[10px] text-gray-300 font-bold uppercase tracking-wider group-hover:bg-white/10 group-hover:border-white/10 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                {(project.liveUrl || project.githubUrl) && (
                  <div className="flex items-center gap-6 pt-3 border-t border-white/5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-violet-400 hover:text-violet-300 flex items-center gap-1.5 transition-colors group/link uppercase tracking-wider"
                      >
                        Live Demo 
                        <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5">↗</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors group/link uppercase tracking-wider"
                      >
                        GitHub 
                        <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}