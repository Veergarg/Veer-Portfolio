"use client";

import { motion } from "framer-motion";
import { services } from "@/data";
import { Service } from "@/types";
import TechIcon from "@/components/ui/TechIcon";

export default function Services() {
  return (
    <section id="services" className="bg-black py-32 px-6 relative">
      {/* Glow effect */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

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
            What I Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Services
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            From idea to deployment — I handle the full software engineering lifecycle so you don&apos;t have to manage multiple people.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service: Service, index: number) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative glass-panel glass-panel-hover rounded-2xl p-8 overflow-hidden"
            >
              {/* Corner lighting */}
              <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-violet-600/10 to-transparent rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Content */}
              <div className="relative z-10 flex flex-col gap-5">
                <div className="w-12 h-12 bg-violet-600/10 border border-violet-500/20 text-violet-400 rounded-xl flex items-center justify-center group-hover:scale-115 transition-transform duration-300">
                  <TechIcon name={service.title} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}