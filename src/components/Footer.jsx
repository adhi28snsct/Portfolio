import React, { useState, useEffect } from "react";
import {
  ArrowUp,
  Github,
  Linkedin,
  ExternalLink,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const [time, setTime] = useState("");

  // Live Local Time (IST)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/adhi28snsct",
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/adhithya-a-8a839425b/",
      icon: Linkedin,
    },
    {
      name: "AdaptWeb",
      url: "https://www.adaptweb.in",
      icon: ExternalLink,
    },
    {
      name: "Email",
      url: "mailto:adhithyaarul28@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <footer className="relative bg-[#08080a] text-white border-t border-white/[0.08] select-none">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16">
        {/* ══════════════════════════════════════════
            RESPONSIVE MAIN GRID
            ══════════════════════════════════════════ */}
        <div className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start justify-between border-b border-white/[0.06]">
          {/* Brand & Studio Info */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="font-sora font-extrabold text-base sm:text-lg text-white tracking-tight">
                ADHITHYA A
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFFF23] text-black">
                DEV
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-mono leading-relaxed max-w-sm">
              Full Stack Web Developer & Founder @ AdaptWeb Studio. Building high-performance SaaS platforms, client solutions and digital products.
            </p>
          </div>

          {/* 2-Column Grid on Mobile for Navigation + Socials */}
          <div className="md:col-span-7 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Quick Nav Links (Vertical) */}
            <div>
              <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#FFFF23] mb-3">
                Navigation
              </div>
              <nav className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs font-sora font-medium text-zinc-400 hover:text-[#FFFF23] hover:translate-x-1 inline-block transition-all duration-200 py-0.5"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Compact Social Media Links */}
            <div>
              <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#FFFF23] mb-3">
                Connect
              </div>
              <div className="flex flex-col gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center justify-between px-3 py-2 sm:py-1.5 rounded-xl bg-white/[0.03] hover:bg-[#FFFF23] border border-white/[0.06] hover:border-[#FFFF23] text-zinc-300 hover:text-black transition-all duration-300 text-xs font-sora font-medium w-full max-w-full sm:max-w-[190px]"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Icon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-black transition-colors shrink-0" />
                        <span className="truncate">{social.name}</span>
                      </div>
                      <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            RESPONSIVE BOTTOM STATUS & COPYRIGHT BAR
            ══════════════════════════════════════════ */}
        <div className="py-6 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono text-zinc-500">
          {/* Location & Time */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#FFFF23]" /> Coimbatore, India
            </span>
            <span className="text-zinc-700 hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5 text-zinc-400">
              <Clock className="w-3 h-3 text-zinc-500" /> {time ? `${time} IST` : "IST"}
            </span>
          </div>

          {/* Copyright */}
          <div className="text-zinc-500">
            © {year} Adhithya A. All rights reserved.
          </div>

          {/* Compact Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-zinc-400 hover:text-[#FFFF23] transition-colors self-end sm:self-auto pt-2 sm:pt-0"
          >
            <span>Back to top</span>
            <div className="w-6 h-6 rounded-full bg-white/[0.06] group-hover:bg-[#FFFF23] group-hover:text-black flex items-center justify-center transition-all">
              <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
