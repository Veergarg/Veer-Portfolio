"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data";

const roles = [
  "Full-Stack Developer",
  "Web & Mobile Specialist",
  "AI Integration Engineer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden grid-bg-overlay"
    >
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Grid decorative lines */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2.5 bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm font-semibold px-5 py-2 rounded-full shadow-lg shadow-violet-500/5 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-400"></span>
          </span>
          Available for Freelance Work
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-8xl font-black text-white tracking-tight mb-6"
        >
          Hi, I&apos;m{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-600 text-glow">
            {personalInfo.name}
          </span>
        </motion.h1>

        {/* Dynamic cycling roles */}
        <div className="h-10 md:h-12 flex items-center justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="text-xl md:text-3xl text-gray-300 font-bold tracking-wide"
            >
              Building{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 border-b-2 border-violet-500/30 pb-0.5">
                {roles[roleIndex]}
              </span>
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-400 text-base md:text-lg max-w-xl mb-12 leading-relaxed font-medium"
        >
          {personalInfo.bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-5"
        >
          <a
            href="#projects"
            className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-violet-600/30 hover:shadow-violet-600/40 text-sm"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="border border-gray-800 hover:border-violet-500 bg-white/5 hover:bg-violet-500/5 text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 backdrop-blur-sm text-sm"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors duration-200 cursor-pointer z-20"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Scroll Down</span>
        <div className="w-5 h-8 border border-gray-600 hover:border-violet-500 rounded-full flex justify-center p-1.5 transition-colors duration-200">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-1 bg-violet-400 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}