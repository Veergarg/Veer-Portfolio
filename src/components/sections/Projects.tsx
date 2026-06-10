"use client";

import { motion } from "framer-motion";
import { projects } from "@/data";
import { Project } from "@/types";

const statusColors: Record<string, string> = {
  Live: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  "In Development": "bg-orange-500/10 border-orange-500/20 text-orange-400",
  Upcoming: "bg-gray-500/10 border-gray-500/20 text-gray-400",
};

export default function Projects() {
  return (
    <section id="projects" className="bg-black py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-violet-500 text-sm font-semibold tracking-widest uppercase mb-4 block">
            My Work
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Featured Projects
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project: Project, index: number) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col gap-6 hover:border-violet-500/40 transition-all duration-300"
            >
              {/* Top Row */}
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 bg-violet-600/20 rounded-xl flex items-center justify-center text-2xl">
                  🚀
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusColors[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech: string) => (
                  <span
                    key={tech}
                    className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-gray-400 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              {(project.liveUrl || project.githubUrl) && (
                <div className="flex items-center gap-4 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}