"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll Spy logic
      const sections = ["about", "skills", "projects", "services", "contact"];
      const scrollPosition = window.scrollY + 160; // Offset for navbar height and margin

      // Special case for top of page
      if (window.scrollY < 100) {
        setActiveSection("");
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial call
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-black/60 backdrop-blur-md border-white/5 py-3 shadow-lg"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a  
          href="#"
          className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-1 group"
        >
          <span>Veer</span>
          <span className="text-violet-500 group-hover:text-violet-400 transition-colors duration-200">.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isLinkActive = activeSection === link.href.replace("#", "");
            return (
              <li key={link.href} className="relative py-2">
                <a  
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 relative z-10 ${
                    isLinkActive ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
                {isLinkActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* CTA Button */}
        <a  
          href="#contact"
          className="hidden md:inline-flex bg-white text-black hover:bg-violet-600 hover:text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md shadow-violet-500/10"
        >
          Hire Me
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white flex flex-col justify-center items-end gap-1.5 w-6 h-6 z-50 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className={`h-0.5 bg-white rounded-full transition-all duration-300 ${menuOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`} />
          <span className={`h-0.5 bg-white rounded-full transition-all duration-300 ${menuOpen ? "w-0 opacity-0" : "w-4.5"}`} style={{ width: menuOpen ? 0 : "18px" }} />
          <span className={`h-0.5 bg-white rounded-full transition-all duration-300 ${menuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-3"}`} style={{ width: menuOpen ? "24px" : "12px" }} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden w-full bg-black/95 border-b border-white/5 backdrop-blur-lg overflow-hidden absolute top-full left-0"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => {
                const isLinkActive = activeSection === link.href.replace("#", "");
                return (
                  <a  
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`text-base font-semibold py-2 transition-colors duration-200 border-b border-white/5 last:border-0 ${
                      isLinkActive ? "text-violet-400" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a    
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="bg-violet-600 hover:bg-violet-700 text-white text-base font-semibold py-3 rounded-xl text-center shadow-lg shadow-violet-600/20"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}