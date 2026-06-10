"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data";

const stats = [
  { label: "Projects Built", value: "2+" },
  { label: "Technologies", value: "10+" },
  { label: "Available", value: "Now" },
];

export default function About() {
  return (
    <section id="about" className="bg-black py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left - Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-violet-500 text-sm font-semibold tracking-widest uppercase mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            I build things that
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-violet-600">
              {" "}live on the internet
            </span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            {personalInfo.bio}
          </p>
          <p className="text-gray-500 text-base leading-relaxed">
            I enjoy turning complex problems into simple, beautiful solutions. 
            Whether it&apos;s a pixel-perfect UI or a smart backend system — 
            I care about the craft at every layer of the stack.
          </p>
        </motion.div>

        {/* Right - Stats + Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
              >
                <p className="text-3xl font-extrabold text-violet-400 mb-1">
                  {stat.value}
                </p>
                <p className="text-gray-500 text-xs font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Info Card */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col gap-4">
            {[
              { label: "Location", value: "India" },
              { label: "Availability", value: "Open to Freelance" },
              { label: "Email", value: personalInfo.email },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <span className="text-gray-500 text-sm">{item.label}</span>
                <span className="text-white text-sm font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}