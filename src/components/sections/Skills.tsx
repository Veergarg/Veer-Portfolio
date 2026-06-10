"use client";

import { motion } from "framer-motion";
import { skills } from "@/data";
import { Skill } from "@/types";

const categories = ["Frontend", "Backend", "Mobile", "AI/ML", "Tools"] as const;

const categoryColors: Record<string, string> = {
  Frontend: "bg-violet-600/10 border-violet-500/20 text-violet-400",
  Backend: "bg-blue-600/10 border-blue-500/20 text-blue-400",
  Mobile: "bg-emerald-600/10 border-emerald-500/20 text-emerald-400",
  "AI/ML": "bg-pink-600/10 border-pink-500/20 text-pink-400",
  Tools: "bg-orange-600/10 border-orange-500/20 text-orange-400",
};

export default function Skills() {
  return (
    <section id="skills" className="bg-black py-32 px-6">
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
            What I Work With
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Skills & Technologies
          </h2>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-col gap-10">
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
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              >
                <p className="text-gray-500 text-xs font-semibold tracking-widest uppercase mb-4">
                  {category}
                </p>
                <div className="flex flex-wrap gap-3">
                  {categorySkills.map((skill: Skill) => (
                    <span
                      key={skill.name}
                      className={`border px-4 py-2 rounded-full text-sm font-medium ${categoryColors[category]}`}
                    >
                      {skill.name}
                    </span>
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