import React, { useState, useEffect } from "react";
import {
  Home,
  User,
  Briefcase,
  Layers,
  Code,
  Mail,
  ArrowUpRight,
  Github,
  Linkedin,
  Copy,
  Check,
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { href: "#hero", num: "01", label: "HOME", icon: Home, id: "hero" },
  { href: "#experience", num: "02", label: "EXPERIENCE", icon: Briefcase, id: "experience" },
  { href: "#about", num: "03", label: "ABOUT", icon: User, id: "about" },
  { href: "#projects", num: "04", label: "PROJECTS", icon: Layers, id: "projects" },
  { href: "#skills", num: "05", label: "SKILLS", icon: Code, id: "skills" },
  { href: "#contact", num: "06", label: "CONTACT", icon: Mail, id: "contact" },
];

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [copied, setCopied] = useState(false);
  const email = "adhithyaarul28@gmail.com";

  // Real-time active section scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY < 200) {
        setActiveSection("hero");
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 140) {
        setActiveSection("contact");
        return;
      }

      const sections = ["hero", "experience", "about", "projects", "skills", "contact"];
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

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <aside
      id="heynesh-sidebar"
      className="hidden lg:flex fixed left-4 top-4 bottom-4 w-[280px] xl:w-[295px] z-50 flex-col justify-between select-none opacity-0 pointer-events-none"
    >
      {/* ── TOP SECTION: BRAND & STATS ── */}
      <div className="space-y-2">
        {/* Brand Card Destination */}
        <div
          id="sidebar-brand-card"
          className="bg-[#FAFAF5]/95 backdrop-blur-xl border border-[#111]/[0.08] rounded-[1.4rem] p-4 shadow-sm space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFF23] border border-[#111] text-[#111] text-[11px] font-sora font-extrabold tracking-wider shadow-sm">
              ADHITHYA®
            </div>
            <div className="flex items-center gap-1.5">
              <a
                href="https://github.com/adhi28snsct"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 rounded-full bg-[#111]/5 hover:bg-[#111] hover:text-[#FFFF23] flex items-center justify-center text-[#111]/70 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/adhithya-a-8a839425b/"
                target="_blank"
                rel="noreferrer"
                className="w-7 h-7 rounded-full bg-[#111]/5 hover:bg-[#111] hover:text-[#FFFF23] flex items-center justify-center text-[#111]/70 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          <p className="text-[11px] font-sora text-[#111]/65 font-medium leading-[1.5]">
            Full Stack Developer & Founder of{" "}
            <strong className="text-[#111] font-extrabold">AdaptWeb</strong>. Delivering digital products that merge technical excellence and high ROI.
          </p>
        </div>

        {/* Stats Card Destination */}
        <div
          id="sidebar-stats-card"
          className="grid grid-cols-2 gap-2 bg-[#FAFAF5]/95 backdrop-blur-xl border border-[#111]/[0.08] rounded-[1.4rem] p-2.5 shadow-sm text-center"
        >
          <div className="p-2 rounded-xl bg-[#111]/[0.03]">
            <div className="text-lg font-sora font-extrabold text-[#111] leading-none">10+</div>
            <div className="text-[9px] font-mono uppercase text-[#111]/45 tracking-wider mt-1">Projects</div>
          </div>
          <div className="p-2 rounded-xl bg-[#111]/[0.03]">
            <div className="text-lg font-sora font-extrabold text-[#111] leading-none">1+</div>
            <div className="text-[9px] font-mono uppercase text-[#111]/45 tracking-wider mt-1">Years Exp</div>
          </div>
        </div>

        {/* ── VERTICAL NAVIGATION MENU DESTINATION ── */}
        <nav
          id="sidebar-nav-card"
          className="bg-[#FAFAF5]/95 backdrop-blur-xl border border-[#111]/[0.08] rounded-[1.4rem] p-1.5 shadow-sm flex flex-col gap-1"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`group flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-sora font-bold tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-[#FFFF23] text-[#111] font-extrabold shadow-sm scale-[1.02]"
                    : "text-[#111]/60 hover:text-[#111] hover:bg-[#111]/5"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`text-[10px] font-mono ${isActive ? "text-[#111]" : "text-[#111]/40"}`}>
                    {item.num}
                  </span>
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#111]" : "text-[#111]/50"}`} />
                  <span>{item.label}</span>
                </div>
                <ArrowUpRight
                  className={`w-3 h-3 transition-transform ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </div>

      {/* ── BOTTOM SECTION: ADAPTWEB + EMAIL + CTA DESTINATIONS ── */}
      <div className="space-y-2 mt-auto pt-1">
        {/* AdaptWeb Studio Destination */}
        <div
          id="sidebar-studio-card"
          className="px-3.5 py-2 rounded-xl bg-[#FAFAF5]/95 backdrop-blur-xl border border-[#111]/[0.08] flex items-center justify-between text-[11px] font-mono text-[#111]/70 shadow-sm"
        >
          <div>
            <div className="font-sora font-extrabold text-[#111] tracking-tight text-xs flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#111] fill-[#FFFF23]" /> ADAPTWEB
            </div>
            <div className="text-[9px] text-[#111]/45 uppercase tracking-wider mt-0.5">
              Founder • Digital Product Studio
            </div>
          </div>
        </div>

        {/* Email Quick-Copy Destination */}
        <button
          id="sidebar-email-card"
          onClick={handleCopyEmail}
          className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#FAFAF5]/95 backdrop-blur-xl border border-[#111]/[0.08] text-[11px] font-mono text-[#111]/70 hover:text-[#111] hover:border-[#111]/20 transition-all shadow-sm group"
        >
          <div className="flex items-center gap-2 truncate">
            <Mail className="w-3.5 h-3.5 text-[#111]/50 group-hover:text-[#111]" />
            <span className="truncate">{email}</span>
          </div>
          {copied ? (
            <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 shrink-0">
              <Check className="w-3 h-3" /> Copied!
            </span>
          ) : (
            <Copy className="w-3 h-3 text-[#111]/40 group-hover:text-[#111] shrink-0" />
          )}
        </button>

        {/* Primary Action CTA Destination */}
        <a
          id="sidebar-cta-card"
          href="#contact"
          className="group flex items-center justify-between px-4 py-3 rounded-[1.1rem] bg-[#FFFF23] border border-[#111] text-[#111] font-sora font-extrabold text-xs uppercase tracking-wider hover:bg-[#111] hover:text-[#FFFF23] transition-all duration-300 shadow-md active:scale-95"
        >
          <span>LET'S TALK</span>
          <div className="w-5 h-5 rounded-full bg-black/10 group-hover:bg-[#FFFF23]/20 flex items-center justify-center transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
        </a>
      </div>
    </aside>
  );
}
