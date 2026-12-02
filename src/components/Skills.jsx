import React, { useEffect, useRef } from "react";
import {
  Sparkles,
  Code2,
  Database,
  Cloud,
  Terminal,
  Layers,
  Smartphone,
  Cpu,
  Workflow,
  Globe,
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const techCategories = [
  {
    number: "01",
    title: "Frontend & Mobile Engineering",
    icon: Smartphone,
    skills: [
      "React",
      "Next.js",
      "Flutter",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "HTML5/CSS3",
    ],
    desc: "Crafting fluid, accessible, and high-performance user interfaces and cross-platform mobile experiences.",
  },
  {
    number: "02",
    title: "Backend, Cloud & Databases",
    icon: Database,
    skills: [
      "Node.js",
      "Express.js",
      "Firebase",
      "Firestore",
      "MongoDB",
      "REST APIs",
      "Cloud Functions",
      "JWT Auth",
      "RBAC",
    ],
    desc: "Architecting scalable backend APIs, real-time database synchronization, authentication, and cloud automation.",
  },
  {
    number: "03",
    title: "Integrations, DevOps & Tools",
    icon: Cloud,
    skills: [
      "Google Forms & Sheets Sync",
      "Vercel",
      "Render",
      "Git / GitHub",
      "ImageKit CDN",
      "Chart.js",
      "Figma",
      "SEO & Web Performance",
    ],
    desc: "Automating data pipelines, continuous deployment, asset optimization, dynamic analytics, and search engine visibility.",
  },
];

const allTools = [
  "React",
  "Next.js",
  "Flutter",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "Firebase",
  "Firestore",
  "MongoDB",
  "REST APIs",
  "Google Forms API",
  "Google Sheets API",
  "GSAP",
  "Framer Motion",
  "Vercel",
  "Render",
  "Git",
  "GitHub",
  "Figma",
  "Chart.js",
  "JWT Auth",
  "RBAC",
  "Cloud Functions",
  "ImageKit CDN",
];

const marqueeItems = [
  "REACT",
  "NEXT.JS",
  "FLUTTER",
  "FIREBASE",
  "NODE.JS",
  "EXPRESS.JS",
  "MONGODB",
  "REST APIS",
  "TAILWIND CSS",
  "TYPESCRIPT",
  "GSAP",
  "VERCEL",
  "GIT",
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from(".skills-header-elem", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-header-area",
          start: "top 80%",
        },
      });

      // Category rows reveal
      gsap.from(".skill-row", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-categories-area",
          start: "top 80%",
        },
      });

      // Individual badges reveal
      gsap.from(".tech-tool-badge", {
        scale: 0.8,
        opacity: 0,
        duration: 0.35,
        stagger: 0.02,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".tools-matrix-area",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-28 sm:py-36 bg-[#080808] text-white relative overflow-hidden"
    >
      {/* Top Hairline Separator */}
      <div className="absolute top-0 inset-x-0 h-px bg-white/10" />

      {/* Subtle Central Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-[#FFFF23]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        
        {/* ══════════════════════════════════════════
            EDITORIAL HEADER
            ══════════════════════════════════════════ */}
        <div className="skills-header-area mb-16 sm:mb-20">
          <div className="skills-header-elem mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FFFF23]/20 bg-[#FFFF23]/5 text-[10px] font-mono uppercase tracking-[0.3em] text-[#FFFF23]">
              <Sparkles className="w-3 h-3 text-[#FFFF23]" />
              <span>03 / Technical Capabilities</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="skills-header-elem text-4xl sm:text-6xl lg:text-7xl font-sora font-extrabold tracking-tighter text-white leading-[1.02]">
                TECH STACK & <br />
                <span className="gradient-heading-yellow">CAPABILITIES.</span>
              </h2>
            </div>

            <div className="lg:col-span-4">
              <p className="skills-header-elem text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                Battle-tested across 10+ production platforms, real-world internships, enterprise CRM workflows, and modern SaaS applications.
              </p>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            INFINITE MARQUEE TICKER STRIP
            ══════════════════════════════════════════ */}
        <div className="mb-20 overflow-hidden border-y border-white/10 bg-[#121212] py-5 relative rounded-2xl">
          <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 text-sm font-sora font-extrabold tracking-widest text-zinc-300 hover:text-[#FFFF23] transition-colors cursor-default"
              >
                <span className="w-2 h-2 rounded-full bg-[#FFFF23]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════
            DETAILED CAPABILITY CATEGORIES
            ══════════════════════════════════════════ */}
        <div className="skills-categories-area space-y-10 sm:space-y-12 mb-24">
          {techCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="skill-row pt-8 sm:pt-10 border-t border-white/10 grid lg:grid-cols-12 gap-8 items-start group"
              >
                {/* Category Number & Title */}
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FFFF23] shrink-0 group-hover:bg-[#FFFF23] group-hover:text-black transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-[#FFFF23] font-bold">
                        {cat.number}.
                      </span>
                      <h3 className="text-xl sm:text-2xl font-sora font-extrabold text-white group-hover:text-[#FFFF23] transition-colors">
                        {cat.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] text-zinc-400 font-light mt-1.5 leading-relaxed max-w-sm">
                      {cat.desc}
                    </p>
                  </div>
                </div>

                {/* Skills Tags List */}
                <div className="lg:col-span-8 flex flex-wrap gap-2.5 sm:gap-3 items-center">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs sm:text-sm font-sora font-semibold text-zinc-200 bg-white/5 border border-white/10 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl hover:border-[#FFFF23] hover:text-[#FFFF23] hover:bg-white/10 transition-all cursor-default select-none shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* ══════════════════════════════════════════
            ALL TOOLS & TECHNOLOGIES MATRIX
            ══════════════════════════════════════════ */}
        <div className="tools-matrix-area pt-12 border-t border-white/10 bg-[#121214]/60 backdrop-blur-xl border rounded-[2rem] p-8 sm:p-10 lg:p-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FFFF23] font-bold mb-2">
                <Zap className="w-3.5 h-3.5 fill-[#FFFF23]" />
                <span>Complete Arsenal</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-sora font-extrabold text-white tracking-tight">
                Tools & Technologies
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xs leading-relaxed">
              Every library, framework, runtime, and API leveraged to build production solutions.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {allTools.map((tool) => (
              <span
                key={tool}
                className="tech-tool-badge px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] hover:bg-[#FFFF23] hover:text-black hover:border-[#FFFF23] text-zinc-300 text-xs font-mono font-medium tracking-wide transition-all duration-300 cursor-default select-none shadow-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}