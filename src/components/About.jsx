import React, { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Code2,
  Rocket,
  GraduationCap,
  Briefcase,
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   STAT COUNTER
   ───────────────────────────────────────────── */
function StatItem({ value, label }) {
  return (
    <div className="about-stat flex flex-col items-center text-center px-6 py-5">
      <span className="text-[2.5rem] sm:text-[3rem] font-sora font-extrabold text-[#111] leading-none tracking-[-0.04em]">
        {value}
      </span>
      <span className="text-[10px] font-mono text-[#111]/40 uppercase tracking-[0.2em] mt-2 whitespace-pre-line leading-snug">
        {label}
      </span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   JOURNEY CARD — heynesh style
   ───────────────────────────────────────────── */
function JourneyCard({ year, title, description, icon: Icon, tags }) {
  return (
    <div className="journey-card relative bg-[#FAFAF5] border border-[#111]/[0.06] rounded-[1.5rem] p-7 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-500 group w-full max-w-[480px]">
      {/* Large Year */}
      <div className="flex items-start justify-between mb-4">
        <span className="text-[3.5rem] sm:text-[4.2rem] font-sora font-extrabold text-[#FFFF23] leading-none tracking-[-0.04em]">
          '{year}
        </span>
        <div className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center mt-2">
          <Icon className="w-4.5 h-4.5 text-[#FFFF23]" strokeWidth={2} />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg sm:text-xl font-sora font-extrabold text-[#111] tracking-tight leading-snug mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-[13px] sm:text-sm text-[#111]/55 font-normal leading-[1.7] mb-5">
        {description}
      </p>

      {/* Tags Row */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#111]/[0.06]">
          <div className="flex flex-wrap gap-1.5 mt-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-[#111]/[0.04] border border-[#111]/[0.06] text-[10px] font-mono text-[#111]/45 uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   CURVED CONNECTOR (SVG segment between cards)
   ───────────────────────────────────────────── */
function CurvedConnector({ direction = "left-to-right" }) {
  // direction: describes curve flow from top card side to bottom card side
  const isLTR = direction === "left-to-right";

  return (
    <div className="connector-segment relative w-full h-24 sm:h-32 lg:h-36 flex items-center justify-center pointer-events-none select-none">
      <svg
        className="w-full h-full max-w-2xl"
        viewBox="0 0 600 120"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Faint background curve */}
        <path
          d={
            isLTR
              ? "M150,0 C150,60 450,60 450,120"
              : "M450,0 C450,60 150,60 150,120"
          }
          stroke="#111"
          strokeOpacity="0.06"
          strokeWidth="2"
          fill="none"
        />
        {/* Main visible curve */}
        <path
          d={
            isLTR
              ? "M150,0 C150,60 450,60 450,120"
              : "M450,0 C450,60 150,60 150,120"
          }
          stroke="#111"
          strokeOpacity="0.18"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="connector-path"
        />
      </svg>
      {/* Yellow dot at midpoint */}
      <div className="timeline-dot absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#FFFF23] border-[3px] border-[#111] z-10 shadow-md" />
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN ABOUT SECTION
   ───────────────────────────────────────────── */
export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from(".about-heading-line", {
        y: "100%",
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-heading-area",
          start: "top 78%",
        },
      });

      // Bio text
      gsap.from(".about-bio-text", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-bio-area",
          start: "top 80%",
        },
      });

      // Stats
      gsap.from(".about-stat", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-stats-row",
          start: "top 85%",
        },
      });

      // Each journey card appears on scroll from its side
      document.querySelectorAll(".journey-item").forEach((item, i) => {
        const isLeft = i % 2 === 0;
        gsap.from(item.querySelector(".journey-card"), {
          x: isLeft ? -80 : 80,
          y: 30,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });

      // Connector curves draw in
      document.querySelectorAll(".connector-segment").forEach((seg) => {
        const path = seg.querySelector(".connector-path");
        if (path) {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: seg,
              start: "top 88%",
            },
          });
        }

        // Dot pop-in
        const dot = seg.querySelector(".timeline-dot");
        if (dot) {
          gsap.from(dot, {
            scale: 0,
            duration: 0.5,
            ease: "back.out(3)",
            scrollTrigger: {
              trigger: seg,
              start: "top 80%",
            },
          });
        }
      });

      // Skills
      gsap.from(".about-skill", {
        scale: 0.7,
        opacity: 0,
        duration: 0.3,
        stagger: 0.03,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".about-skills-area",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const milestones = [
    {
      year: "22",
      title: "Started my AI & ML journey",
      description:
        "Started my B.Tech in Artificial Intelligence & Machine Learning at SNS College of Technology. While learning AI, I became increasingly interested in building real products with code.",
      icon: GraduationCap,
      tags: ["AI & ML", "Python", "SNS College"],
    },

    {
      year: "23",
      title: "Found my way into full-stack",
      description:
        "Started going beyond coursework and focused on web development. Learned JavaScript, React, Node.js and MongoDB, and began building complete applications instead of just individual features.",
      icon: Code2,
      tags: ["JavaScript", "React", "Node.js", "MongoDB"],
    },

    {
      year: "24",
      title: "Started building for real users",
      description:
        "Moved from learning projects to real-world development. Built client-facing applications, worked with modern frontend and backend technologies, and learned what it actually takes to ship software.",
      icon: Briefcase,
      tags: ["Full Stack", "Client Projects", "MERN"],
    },

    {
      year: "25",
      title: "Built production systems",
      description:
        "Started working on larger systems including SaaS platforms, CRM and lead management workflows, authentication, role-based access, integrations and cloud automation.",
      icon: Rocket,
      tags: ["SaaS", "CRM", "RBAC", "Firebase"],
    },

    {
      year: "26",
      title: "From developer to builder",
      description:
        "Founded AdaptWeb and started building products of my own — from high-performance websites to business tools and the Website Cost Calculator. Today, I'm focused on building useful products, solving real problems and shipping faster.",
      icon: Zap,
      tags: ["AdaptWeb", "Next.js", "SaaS", "AI"],
    },
  ];

  const skills = [
    "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS",
    "Node.js", "Express", "Firebase", "MongoDB", "Firestore",
    "REST APIs", "GSAP", "Framer Motion", "Vercel", "Git",
    "Figma", "Chart.js", "JWT Auth", "RBAC", "Cloud Functions",
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden"
      style={{ backgroundColor: "#EDECDA" }}
    >
      {/* Top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-[#111]/10" />

      {/* ══════════════════════════════════════════
          SECTION 1: HEADING + BIO + STATS
          ══════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-20 sm:pb-24">
        {/* Tag */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111] text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#FFFF23]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFFF23] animate-pulse" />
            About me
          </div>
        </div>

        {/* Heading */}
        <div className="about-heading-area mb-14 sm:mb-20 max-w-4xl">
          <h2 className="text-[2.4rem] sm:text-[3.8rem] lg:text-[4.8rem] font-sora font-extrabold tracking-[-0.04em] leading-[1.06]">
            <span className="about-heading-line block overflow-hidden">
              <span className="block text-[#111]">Building digital</span>
            </span>
            <span className="about-heading-line block overflow-hidden">
              <span className="block text-[#111]">products that drive</span>
            </span>
            <span className="about-heading-line block overflow-hidden">
              <span
                className="block"
                style={{
                  background: "linear-gradient(266deg, #3d3d3d 12%, #000 93%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                real business results.
              </span>
            </span>
          </h2>
        </div>

        {/* Bio + Stats Row */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Bio Text */}
          <div className="about-bio-area lg:col-span-7 space-y-6">
            <p className="about-bio-text text-xl sm:text-2xl font-sora font-medium text-[#111] leading-[1.55] tracking-[-0.01em]">
              I'm{" "}
              <strong className="font-extrabold">Adhithya A</strong>, a Full
              Stack Developer and the founder of{" "}
              <strong className="font-extrabold underline decoration-[#FFFF23] decoration-[3px] underline-offset-4">
                AdaptWeb
              </strong>
              , currently pursuing B.Tech in AI & ML at{" "}
              <strong className="font-bold">SNS College of Technology</strong>.
            </p>
            <p className="about-bio-text text-base sm:text-lg text-[#111]/60 font-normal leading-[1.7]">
              I specialize in crafting production-grade SaaS platforms, enterprise
              CRM systems, and high-performance web applications that deliver
              measurable ROI.
            </p>

            {/* CTA */}
            <div className="about-bio-text pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#111] text-white font-sora font-bold text-xs uppercase tracking-[0.15em] hover:bg-[#FFFF23] hover:text-[#111] transition-all duration-400 shadow-lg"
              >
                <span>Available for Hire</span>
                <ArrowUpRight
                  className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  strokeWidth={2.5}
                />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="about-stats-row lg:col-span-5 grid grid-cols-2 gap-px bg-[#111]/[0.06] rounded-[1.5rem] overflow-hidden border border-[#111]/[0.06]">
            <div className="bg-[#EDECDA]">
              <StatItem value="10+" label={"Production\nProjects"} />
            </div>
            <div className="bg-[#EDECDA]">
              <StatItem value="3+" label={"Years of\nExperience"} />
            </div>
            <div className="bg-[#EDECDA]">
              <StatItem value="15+" label={"Happy\nClients"} />
            </div>
            <div className="bg-[#EDECDA]">
              <StatItem value="99%" label={"Client\nSatisfaction"} />
            </div>
          </div>
        </div>
      </div>

      {/* ── DIVIDER ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="h-px bg-[#111]/10" />
      </div>

      {/* ══════════════════════════════════════════
          SECTION 2: JOURNEY TIMELINE
          (heynesh.com diagonal flow design)
          ══════════════════════════════════════════ */}
      <div className="timeline-section max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
        {/* Section Label */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#111]/10 bg-[#E8E7D0] text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#111]/50 mb-5">
            My Journey
          </div>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-sora font-extrabold text-[#111] tracking-[-0.03em] leading-[1.08]">
            The path so far
          </h3>
        </div>

        {/* Journey Flow — alternating cards with curved connectors */}
        <div className="flex flex-col items-center">
          {milestones.map((milestone, i) => {
            const isLeft = i % 2 === 0;
            const isLast = i === milestones.length - 1;
            // Determine connector direction
            // After a left card, curve goes left-to-right (to reach right card)
            // After a right card, curve goes right-to-left (to reach left card)
            const connectorDir = isLeft ? "left-to-right" : "right-to-left";

            return (
              <React.Fragment key={milestone.year}>
                {/* Card Row — offset left or right */}
                <div
                  className={`journey-item w-full flex ${isLeft
                      ? "justify-start lg:justify-start lg:pl-8"
                      : "justify-end lg:justify-end lg:pr-8"
                    }`}
                >
                  <JourneyCard {...milestone} />
                </div>

                {/* Curved Connector to next card */}
                {!isLast && <CurvedConnector direction={connectorDir} />}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* ── DIVIDER ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="h-px bg-[#111]/10" />
      </div>

      {/* ══════════════════════════════════════════
          SECTION 3: TECH STACK
          ══════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 sm:py-24 pb-28 sm:pb-36">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          {/* Left */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#111]/10 bg-[#E8E7D0] text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#111]/50 mb-5">
              Tech Stack
            </div>
            <h3 className="text-3xl sm:text-4xl font-sora font-extrabold text-[#111] tracking-[-0.03em] leading-[1.1] mb-4">
              Tools &<br />
              Technologies
            </h3>
            <p className="text-sm text-[#111]/45 leading-relaxed max-w-xs">
              Battle-tested across 10+ production projects and real-world client
              engagements.
            </p>
          </div>

          {/* Skill Tags */}
          <div className="about-skills-area lg:col-span-8 flex flex-wrap gap-2.5 items-start content-start">
            {skills.map((skill) => (
              <span
                key={skill}
                className="about-skill px-5 py-2.5 rounded-full border border-[#111]/[0.07] bg-[#E8E7D0] hover:bg-[#111] hover:text-[#FFFF23] hover:border-transparent text-[#111]/60 text-xs sm:text-[13px] font-sora font-semibold tracking-tight cursor-default transition-all duration-300 select-none"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
