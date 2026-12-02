import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Briefcase, Layers, Code, Mail, ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { href: "#hero", label: "Home", icon: Home },
  { href: "#experience", label: "Experience", icon: Briefcase },
  { href: "#about", label: "About", icon: User },
  { href: "#projects", label: "Projects", icon: Layers },
  { href: "#skills", label: "Skills", icon: Code },
  { href: "#contact", label: "Contact", icon: Mail },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateActiveSection = () => {
      const sections = ["hero", "experience", "about", "projects", "skills", "contact"];
      const scrollY = window.scrollY;

      // 1. Top of page -> Hero
      if (scrollY < 80) {
        setActiveSection("hero");
        return;
      }

      // 2. Near bottom of page -> Contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        setActiveSection("contact");
        return;
      }

      // 3. Find which section occupies the viewport reference line (38% from top)
      const triggerPoint = window.innerHeight * 0.38;
      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerPoint && rect.bottom > triggerPoint) {
            setActiveSection(sections[i]);
            return;
          }
        }
      }
    };

    // Run on initial load and scroll/resize
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <>
      {/* TOP NAVIGATION BAR (Visible on Mobile/Tablet < lg) */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4 pb-2 bg-gradient-to-b from-[#f5f5f0]/90 via-[#f5f5f0]/60 to-transparent backdrop-blur-md select-none font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* LEFT: STATUS & IDENTITY PILL */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden md:flex items-center gap-2 text-[#111111]/60">
              <span className="w-2 h-2 rounded-full bg-[#FFFF23] animate-pulse shadow-sm"></span>
              <span className="font-bold">ADHITHYA A • FULL STACK</span>
            </div>
            <a
              href="#hero"
              className="flex items-center gap-2 border border-[#111111]/10 bg-white/80 backdrop-blur-xl rounded-full pl-1.5 pr-4 py-1.5 transition-colors hover:bg-white shadow-sm"
            >
              <span className="w-5 h-5 rounded-full bg-[#FFFF23] text-[#111111] flex items-center justify-center font-sora font-extrabold text-[10px]">
                A
              </span>
              <span className="text-[#111111] font-sora font-bold tracking-widest text-[11px]">ADHITHYA</span>
            </a>
          </div>

          {/* CENTER: MAIN NAVIGATION PILL */}
          <nav className="hidden lg:flex items-center gap-1 border border-[#111111]/10 bg-white/80 backdrop-blur-xl rounded-full p-1.5 shadow-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full font-sora text-[11px] font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-[#FFFF23] text-[#111111] font-extrabold shadow-sm scale-[1.02]"
                      : "text-[#111111]/60 hover:text-[#111111] hover:bg-[#111111]/5"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#111111]" : "text-[#111111]/60"}`} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* RIGHT: CONTACT & FOUNDER STATUS */}
          <div className="flex items-center gap-3 sm:gap-6">
            <a
              href="#contact"
              className="bg-[#111111] hover:bg-[#333333] active:scale-95 text-[#f5f5f0] px-5 py-2.5 rounded-full font-sora font-extrabold text-[11px] tracking-wider flex items-center gap-1.5 transition-all shadow-md"
            >
              <span>CONTACT</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>

            <span className="hidden xl:flex items-center gap-2 text-[#111111]/60 font-bold">
              <Briefcase className="w-3.5 h-3.5" /> FOUNDER @ ADAPTWEB
            </span>

            {/* MOBILE MENU TOGGLE */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 bg-white/90 border border-[#111111]/10 text-[#111111] rounded-full hover:bg-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#f5f5f0]/95 backdrop-blur-2xl z-40 lg:hidden flex flex-col justify-center px-6 pt-20"
          >
            <div className="flex flex-col gap-3 max-w-sm mx-auto w-full">
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#111111]/50 font-bold mb-4 text-center">
                Navigation
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between p-4 rounded-2xl text-base font-sora font-bold transition-all border ${
                      isActive
                        ? "bg-[#FFFF23] text-[#111111] border-[#FFFF23] shadow-md"
                        : "bg-white border-[#111111]/10 text-[#111111] hover:border-[#111111]/30"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${isActive ? "text-[#111111]" : "text-[#111111]/50"}`} />
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-5 h-5 opacity-40" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}