"use client";

import { motion } from "framer-motion";
import { skills } from "@/data";
import { Skill } from "@/types";
import TechIcon from "@/components/ui/TechIcon";

const categories = ["Frontend", "Backend", "Mobile", "AI/ML", "Tools"] as const;

const categoryColors: Record<string, string> = {
  Frontend: "text-violet-400 border-violet-500/20 bg-violet-500/5",
  Backend: "text-blue-400 border-blue-500/20 bg-blue-500/5",
  Mobile: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
  "AI/ML": "text-pink-400 border-pink-500/20 bg-pink-500/5",
  Tools: "text-orange-400 border-orange-500/20 bg-orange-500/5",
};

export default function Skills() {
  return (
    <section id="skills" className="bg-black py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-violet-500 text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            What I Work With
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Skills & Technologies
          </h2>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-col gap-12">
          {categories.map((category, catIndex) => {
            const categorySkills = skills.filter(
              (s: Skill) => s.category === category
            );
            if (categorySkills.length === 0) return null;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.05 }}
                className="flex flex-col gap-5"
              >
                <div className="flex items-center gap-3">
                  <p className="text-gray-400 text-xs font-extrabold tracking-[0.15em] uppercase">
                    {category}
                  </p>
                  <div className="flex-1 h-[1px] bg-white/5" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {categorySkills.map((skill: Skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3, scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                      className={`flex items-center gap-3 border px-4 py-3 rounded-xl transition-all duration-300 ${categoryColors[category]} hover:border-white/20`}
                    >
                      <TechIcon name={skill.name} className="w-5 h-5 flex-shrink-0" />
                      <span className="text-white text-xs font-bold tracking-wide">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}