"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { personalInfo } from "@/data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("https://formspree.io/f/xvznqdnl", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (res.ok) setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-black py-32 px-6 relative">
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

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
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Let&apos;s Work Together
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Have an exciting project in mind or just want to connect? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-8"
          >
            <div>
              <h3 className="text-2xl font-black text-white mb-4">
                Contact Information
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm font-medium">
                Feel free to reach out directly through email, or connect with me on socials. I typically reply within 24 hours.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 text-gray-300 hover:text-violet-400 transition-colors duration-200 group"
              >
                <div className="w-12 h-12 bg-white/5 border border-white/5 group-hover:border-violet-500/30 group-hover:bg-violet-600/5 rounded-xl flex items-center justify-center text-lg transition-all duration-300">
                  ✉️
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider">Email Me</p>
                  <p className="text-sm font-bold">{personalInfo.email}</p>
                </div>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-gray-300 hover:text-violet-400 transition-colors duration-200 group"
              >
                <div className="w-12 h-12 bg-white/5 border border-white/5 group-hover:border-violet-500/30 group-hover:bg-violet-600/5 rounded-xl flex items-center justify-center text-lg transition-all duration-300">
                  🐙
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider">GitHub</p>
                  <p className="text-sm font-bold">@Veergarg</p>
                </div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-gray-300 hover:text-violet-400 transition-colors duration-200 group"
              >
                <div className="w-12 h-12 bg-white/5 border border-white/5 group-hover:border-violet-500/30 group-hover:bg-violet-600/5 rounded-xl flex items-center justify-center text-lg transition-all duration-300">
                  💼
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider">LinkedIn</p>
                  <p className="text-sm font-bold">Veer Garg</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-2xl p-8 shadow-xl shadow-violet-950/5"
          >
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center gap-5">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/5">
                  ✓
                </div>
                <h3 className="text-2xl font-black text-white">Message Sent!</h3>
                <p className="text-gray-400 text-sm max-w-xs leading-relaxed font-medium">
                  Thank you for reaching out. I will get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Floating label for Name */}
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder=" "
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="peer w-full bg-black border border-white/10 rounded-xl px-4 pt-6 pb-2 text-sm text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all duration-300"
                  />
                  <label 
                    htmlFor="name" 
                    className="absolute left-4 top-4 z-10 origin-[0] -translate-y-2.5 scale-75 text-gray-500 duration-300 transform pointer-events-none peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-2.5 peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-2.5 font-semibold text-xs"
                  >
                    Your Name
                  </label>
                </div>

                {/* Floating label for Email */}
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder=" "
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="peer w-full bg-black border border-white/10 rounded-xl px-4 pt-6 pb-2 text-sm text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all duration-300"
                  />
                  <label 
                    htmlFor="email" 
                    className="absolute left-4 top-4 z-10 origin-[0] -translate-y-2.5 scale-75 text-gray-500 duration-300 transform pointer-events-none peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-2.5 peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-2.5 font-semibold text-xs"
                  >
                    Email Address
                  </label>
                </div>

                {/* Floating label for Message */}
                <div className="relative">
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder=" "
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="peer w-full bg-black border border-white/10 rounded-xl px-4 pt-6 pb-2 text-sm text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all duration-300 resize-none min-h-[120px]"
                  />
                  <label 
                    htmlFor="message" 
                    className="absolute left-4 top-4 z-10 origin-[0] -translate-y-2.5 scale-75 text-gray-500 duration-300 transform pointer-events-none peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-2.5 peer-focus:text-violet-400 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:-translate-y-2.5 font-semibold text-xs"
                  >
                    Tell me about your project...
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3.5 rounded-xl transition-all duration-300 transform hover:scale-102 active:scale-98 text-sm mt-2 shadow-lg shadow-violet-600/20"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}