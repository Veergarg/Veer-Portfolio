"use client";

import { personalInfo } from "@/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="text-xl font-extrabold text-white tracking-tight">
          Veer<span className="text-violet-500">.</span>
        </a>

        {/* Copyright */}
        <p className="text-gray-600 text-sm">
          © {year} {personalInfo.name}. All rights reserved.
        </p>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-violet-400 text-sm transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-violet-400 text-sm transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-gray-600 hover:text-violet-400 text-sm transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}