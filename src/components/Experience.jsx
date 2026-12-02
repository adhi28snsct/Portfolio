import React, { useEffect, useRef } from "react";
import {
  Briefcase,
  Calendar,
  Building2,
  Sparkles,
  ArrowUpRight,
  Smartphone,
  Globe,
  BellRing,
  Workflow,
  FileSpreadsheet,
  BookOpen,
  CheckCircle2,
  Database,
  Layers,
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: "cs-pocket",
    company: "CS Pocket IT Solutions",
    role: "Software Developer Intern",
    badge: "INTERNSHIP",
    status: "Present",
    isCurrent: true,
    duration: "December 2025 – Present",
    location: "On-site / Hybrid",
    headline: "Lead Management System (LMS) for Automotive & Showroom Operations",
    summary:
      "Working as a Software Developer Intern contributing to a real-world, production Lead Management System (LMS) engineered for showroom sales teams to streamline lead intake, live synchronization, and end-to-end follow-up tracking.",
    keyPoints: [
      {
        icon: Globe,
        title: "Web & Mobile LMS Ecosystem",
        desc: "Contributed to both the responsive Next.js web application and the cross-platform Flutter mobile app, delivering synchronized interfaces for field reps and showroom managers.",
      },
      {
        icon: Workflow,
        title: "Google Forms & Sheets Live Sync",
        desc: "Engineered automated data ingestion workflows that synchronize customer walk-in leads from Google Forms directly into Firestore and Google Sheets in real time.",
      },
      {
        icon: BellRing,
        title: "Real-Time Notifications & Pipeline Updates",
        desc: "Implemented instantaneous lead status updates, activity tracking, and push notification triggers for sales representatives upon new inquiries.",
      },
      {
        icon: Layers,
        title: "Full-Stack & Integration Workflows",
        desc: "Developed end-to-end features spanning frontend UI dashboards, Firebase backend architecture, authentication, role-based access, and lead follow-up pipelines.",
      },
    ],
    techStack: [
      "Next.js",
      "React",
      "Firebase",
      "Firestore",
      "Flutter",
      "Google Forms",
      "Google Sheets",
      "Tailwind CSS",
      "Cloud Functions",
    ],
  },
  {
    id: "zidio",
    company: "Zidio Development",
    role: "Web Developer Intern",
    badge: "INTERNSHIP",
    status: "Completed",
    isCurrent: false,
    duration: "July 2025 – September 2025",
    location: "Remote",
    headline: "Full-Stack Web Development & Data Platforms",
    summary:
      "Delivered full-stack features, REST API endpoints, and clean user interfaces across two core web applications using the MERN stack.",
    projects: [
      {
        title: "Excel Analytics Platform",
        icon: FileSpreadsheet,
        desc: "Full-stack analytics solution allowing users to upload, parse, and analyze spreadsheet data with interactive visual charts and downloadable insight reports.",
        contributions: [
          "Developed frontend visualization interfaces connected to custom backend REST APIs.",
          "Implemented robust Excel parsing algorithms and MongoDB schema designs.",
          "Ensured fluid responsiveness across desktop and mobile browsers.",
        ],
      },
      {
        title: "Full-Stack Blog Platform",
        icon: BookOpen,
        desc: "Modern content publishing and management platform with user authentication, post creation, commenting systems, and administrative moderation.",
        contributions: [
          "Engineered backend CRUD APIs and integrated secure database operations.",
          "Built responsive UI with intuitive markdown editing and content presentation.",
          "Focused on delivering optimized page loads and smooth user interactions.",
        ],
      },
    ],
    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "REST APIs",
      "JavaScript (ES6+)",
      "Tailwind CSS",
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance
      gsap.from(".exp-header-elem", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".exp-header-area",
          start: "top 80%",
        },
      });

      // Experience cards reveal
      document.querySelectorAll(".exp-card").forEach((card, idx) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          delay: idx * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden py-28 sm:py-36"
      style={{ backgroundColor: "#EDECDA" }}
    >
      {/* Top Hairline Separator */}
      <div className="absolute top-0 inset-x-0 h-px bg-[#111]/10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* ══════════════════════════════════════════
            SECTION HEADER
            ══════════════════════════════════════════ */}
        <div className="exp-header-area mb-16 sm:mb-20">
          {/* Section Pill Badge */}
          <div className="exp-header-elem mb-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111] text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#FFFF23] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFFF23] animate-pulse" />
              01 / Work Experience
            </div>
          </div>

          {/* Heading */}
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="exp-header-elem text-[2.4rem] sm:text-[3.8rem] lg:text-[4.6rem] font-sora font-extrabold tracking-[-0.04em] leading-[1.05] text-[#111]">
                Real-world systems, <br />
                <span
                  style={{
                    background: "linear-gradient(266deg, #3d3d3d 12%, #000 93%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  engineered for scale.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4">
              <p className="exp-header-elem text-sm sm:text-base text-[#111]/65 font-normal leading-[1.7]">
                Proven internship experience developing production web platforms, cross-platform mobile apps, cloud integrations, and live lead automation pipelines.
              </p>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            EXPERIENCE CARDS LIST
            ══════════════════════════════════════════ */}
        <div className="space-y-12 sm:space-y-16">
          
          {/* ─────────────────────────────────────────
              CARD 1: CS POCKET IT SOLUTIONS (CURRENT)
              ───────────────────────────────────────── */}
          <div className="exp-card relative bg-[#FAFAF5] border border-[#111]/[0.08] rounded-[1.8rem] sm:rounded-[2.2rem] p-7 sm:p-10 lg:p-12 shadow-sm hover:shadow-xl transition-all duration-500 group">
            
            {/* Top Row: Company & Duration Meta */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[#111]/[0.08]">
              <div className="flex items-start sm:items-center gap-4">
                {/* Company Icon Badge */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FFFF23] border border-[#111] flex items-center justify-center shrink-0 shadow-sm group-hover:rotate-6 transition-transform">
                  <Zap className="w-6 h-6 text-[#111] fill-[#111]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-sora font-extrabold text-[#111] tracking-tight">
                      CS Pocket IT Solutions
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#111] text-[#FFFF23] text-[10px] font-mono font-bold tracking-wider uppercase">
                      Internship
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm font-sora font-semibold text-[#111]/60">
                    <span className="text-[#111] font-bold">Software Developer Intern</span>
                    <span>•</span>
                    <span className="text-[#111]/50">{experiences[0].location}</span>
                  </div>
                </div>
              </div>

              {/* Status & Date Pill */}
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-xs font-mono font-bold tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Present</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111]/[0.04] border border-[#111]/[0.08] text-[#111]/70 text-xs font-mono font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-[#111]/50" />
                  <span>December 2025 – Present</span>
                </div>
              </div>
            </div>

            {/* Description & Lead System Headline */}
            <div className="mt-7 space-y-4">
              <div className="inline-block px-3 py-1 rounded-lg bg-[#FFFF23]/40 border border-[#111]/10 text-xs font-mono font-bold text-[#111] tracking-wide">
                🚀 Featured Production Project: Lead Management System (LMS)
              </div>
              <p className="text-sm sm:text-base text-[#111]/75 font-normal leading-[1.75] max-w-4xl">
                {experiences[0].summary}
              </p>
            </div>

            {/* Key Contributions Grid */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4 sm:gap-5">
              {experiences[0].keyPoints.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-[#EDECDA]/60 border border-[#111]/[0.06] hover:bg-[#EDECDA] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-xl bg-[#111] flex items-center justify-center text-[#FFFF23] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-sora font-extrabold text-[#111] tracking-tight">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#111]/65 leading-[1.65]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Tech Stack Pills */}
            <div className="mt-8 pt-6 border-t border-[#111]/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111]/50 font-bold">
                <span>Tech Stack</span>
                <span>→</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {experiences[0].techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full bg-[#111]/[0.04] border border-[#111]/[0.08] text-xs font-mono font-semibold text-[#111]/80 hover:bg-[#111] hover:text-[#FFFF23] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* ─────────────────────────────────────────
              CARD 2: ZIDIO DEVELOPMENT
              ───────────────────────────────────────── */}
          <div className="exp-card relative bg-[#FAFAF5] border border-[#111]/[0.08] rounded-[1.8rem] sm:rounded-[2.2rem] p-7 sm:p-10 lg:p-12 shadow-sm hover:shadow-xl transition-all duration-500 group">
            
            {/* Top Row: Company & Duration Meta */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[#111]/[0.08]">
              <div className="flex items-start sm:items-center gap-4">
                {/* Company Icon Badge */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#111] border border-[#111] flex items-center justify-center shrink-0 shadow-sm group-hover:rotate-6 transition-transform">
                  <Building2 className="w-6 h-6 text-[#FFFF23]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-sora font-extrabold text-[#111] tracking-tight">
                      Zidio Development
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#111] text-[#FFFF23] text-[10px] font-mono font-bold tracking-wider uppercase">
                      Internship
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm font-sora font-semibold text-[#111]/60">
                    <span className="text-[#111] font-bold">Web Developer Intern</span>
                    <span>•</span>
                    <span className="text-[#111]/50">{experiences[1].location}</span>
                  </div>
                </div>
              </div>

              {/* Status & Date Pill */}
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111]/[0.04] border border-[#111]/[0.08] text-[#111]/70 text-xs font-mono font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-[#111]/50" />
                  <span>July 2025 – September 2025</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-7">
              <p className="text-sm sm:text-base text-[#111]/75 font-normal leading-[1.75] max-w-4xl">
                {experiences[1].summary}
              </p>
            </div>

            {/* Sub-Projects Breakdown (2 Project Blocks) */}
            <div className="mt-8 grid lg:grid-cols-2 gap-6">
              {experiences[1].projects.map((proj, idx) => {
                const Icon = proj.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-[#EDECDA]/60 border border-[#111]/[0.06] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-xl bg-[#111] text-[#FFFF23] flex items-center justify-center shrink-0">
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-[#111]/45 uppercase tracking-wider block">
                            Project 0{idx + 1}
                          </span>
                          <h4 className="text-base font-sora font-extrabold text-[#111] tracking-tight">
                            {proj.title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-xs sm:text-[13px] text-[#111]/70 leading-[1.65] mb-4">
                        {proj.desc}
                      </p>

                      {/* Bulleted Points */}
                      <ul className="space-y-2">
                        {proj.contributions.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs text-[#111]/65 leading-[1.6]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#111] mt-1.5 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tech Stack Pills */}
            <div className="mt-8 pt-6 border-t border-[#111]/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111]/50 font-bold">
                <span>Tech Stack</span>
                <span>→</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {experiences[1].techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full bg-[#111]/[0.04] border border-[#111]/[0.08] text-xs font-mono font-semibold text-[#111]/80 hover:bg-[#111] hover:text-[#FFFF23] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
