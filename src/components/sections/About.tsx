"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data";

const stats = [
  { label: "Projects Built", value: "2+" },
  { label: "Technologies", value: "10+" },
  { label: "Available", value: "Now" },
];

const tabs = [
  { id: "highlights", label: "Highlights" },
  { id: "philosophy", label: "Philosophy" },
  { id: "journey", label: "Journey" },
];

export default function About() {
  const [activeTab, setActiveTab] = useState("highlights");

  return (
    <section id="about" className="bg-black py-32 px-6 relative overflow-hidden">
      {/* Subtle blur overlay */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left - Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-violet-500 text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
            I build things that
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-600 text-glow">
              {" "}live on the internet
            </span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6 font-medium">
            {personalInfo.bio}
          </p>
          <p className="text-gray-400 text-base leading-relaxed">
            I enjoy turning complex coding challenges into lightweight, beautiful digital solutions. 
            Whether it&apos;s a pixel-perfect, interactive responsive frontend layout or a scalable AI-driven server backend — 
            I focus on writing semantic, clean, and modular code.
          </p>
        </motion.div>

        {/* Right - Tabs Section */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          {/* Tab Selector */}
          <div className="flex border-b border-white/10 gap-2 p-1 bg-white/5 rounded-xl backdrop-blur-md">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 py-3 text-sm font-semibold rounded-lg transition-colors duration-300 ${
                  activeTab === tab.id ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeAboutTab"
                    className="absolute inset-0 bg-white/10 rounded-lg border border-white/10 shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content Box */}
          <div className="glass-panel rounded-2xl p-8 min-h-[310px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {activeTab === "highlights" && (
                <motion.div
                  key="highlights"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-4">
                    {stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="bg-white/5 border border-white/5 rounded-xl p-4 text-center hover:border-violet-500/30 transition-all duration-300 hover:bg-violet-600/5 group"
                      >
                        <p className="text-3xl font-black text-violet-400 mb-1 group-hover:text-fuchsia-400 transition-colors duration-200">
                          {stat.value}
                        </p>
                        <p className="text-gray-400 text-[10px] uppercase tracking-wider font-semibold">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Info list */}
                  <div className="flex flex-col gap-3.5">
                    {[
                      { label: "Location", value: "India" },
                      { label: "Availability", value: "Open for Projects" },
                      { label: "Email", value: personalInfo.email },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                        <span className="text-gray-400 text-sm font-medium">{item.label}</span>
                        <span className="text-white text-sm font-semibold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "philosophy" && (
                <motion.div
                  key="philosophy"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-5"
                >
                  <h3 className="text-lg font-bold text-violet-400">Core Principles</h3>
                  <ul className="flex flex-col gap-4">
                    <li className="flex gap-3">
                      <span className="text-violet-400 text-lg">⚡</span>
                      <div>
                        <h4 className="text-white text-sm font-bold">Fast & Lightweight</h4>
                        <p className="text-gray-400 text-xs mt-1">Optimizing assets, layouts, and server calls to deliver instantaneous load speeds.</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-violet-400 text-lg">🎨</span>
                      <div>
                        <h4 className="text-white text-sm font-bold">Refined Aesthetics</h4>
                        <p className="text-gray-400 text-xs mt-1">Building interfaces that follow modern web trends — micro-animations, glassmorphism, and structured palettes.</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-violet-400 text-lg">🤖</span>
                      <div>
                        <h4 className="text-white text-sm font-bold">Smart Integration</h4>
                        <p className="text-gray-400 text-xs mt-1">Enhancing traditional applications with intelligent AI features and automated workflows.</p>
                      </div>
                    </li>
                  </ul>
                </motion.div>
              )}

              {activeTab === "journey" && (
                <motion.div
                  key="journey"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-4"
                >
                  <h3 className="text-lg font-bold text-violet-400">Timeline</h3>
                  <div className="flex flex-col gap-4 border-l border-white/10 pl-4 relative">
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-violet-500 border-2 border-black" />
                      <p className="text-xs text-violet-400 font-bold">2026 - Present</p>
                      <h4 className="text-white text-sm font-bold">Freelance Web Architect</h4>
                      <p className="text-gray-400 text-xs mt-1">Focusing on full-stack web products, React Native solutions, and customized business software.</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-600 border-2 border-black" />
                      <p className="text-xs text-gray-500 font-bold">2025</p>
                      <h4 className="text-white text-sm font-bold">AI Logistics App Developer</h4>
                      <p className="text-gray-400 text-xs mt-1">Designed ML routing workflows and reactive portals for smart delivery distributions.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}