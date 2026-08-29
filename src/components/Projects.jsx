import React, { useState, useEffect, useRef } from "react";
import ProjectCard from "./ProjectCard";
import { Sparkles, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Authentic project data (DO NOT INVENT / DO NOT ALTER CONTENT)
const projects = [
  {
    title: "AdaptWeb — Digital Product Studio",
    description:
      "Founded and developed AdaptWeb, a premium digital product studio specializing in high-performance websites, SaaS platforms, AI-powered solutions, and business systems. Built with a strong focus on modern UI/UX, SEO, accessibility, performance, and scalable architecture.",
    demo: "https://www.adaptweb.in",
    code: null,
    images: [
      "/Adaptweb home page.png",
      "/Adaptweb solutions.png",
      "/Adaptweb works.png",
      "/Adaptweb works2.png",
    ],
    video: "/Adaptweb.mp4",
    tags: [
      "Next.js",
      "React",
      "Tailwind",
      "Firebase",
      "SEO",
      "UI/UX",
      "ImageKit",
      "Vercel",
    ],
    note: "Founder • Full Stack Developer • Production Website",
    category: "SaaS",
  },
  {
    title: "AdaptWeb Cost Calculator",
    description:
      "An interactive project cost estimation and scoping tool engineered for AdaptWeb. Enables clients to configure dynamic feature matrices with real-time price estimation, instant PDF quote generation, auto-email delivery, and automated lead synchronization.",
    demo: "https://calculator.adaptweb.in",
    code: null,
    images: [
      "/cost cals landing page.png",
    ],
    video: "/cost cals.mp4",
    videos: [
      "/cost cals.mp4",
      "/cost cals 2.mp4",
    ],
    tags: [
      "Next.js",
      "Firebase",
      "Tailwind",
      "Framer Motion",
      "SaaS",
    ],
    note: "+60% Sales Funnel Conversion • Self-Serve Scoping & Auto PDF Quotes",
    category: "SaaS",
  },
  {
    title: "Salon Management & Booking SaaS",
    description:
      "A SaaS-based salon booking platform that helps businesses manage appointments, services, and customers efficiently. Features a public booking interface, admin dashboard, and automated notifications to reduce missed appointments and improve operations.",
    demo:
      "https://salon-system--saloon-management-a5bd6.us-central1.hosted.app",
    images: [
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_.png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_ (1).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments (1).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments (3).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments.png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_saloon_b15-adhithya-a-jefs.png"
    ],
    video:
      "https://ik.imagekit.io/adhithya/SaloonManagement%20/Screen%20Recording%202026-05-06%20201333.mp4?updatedAt=1778142227018",
    tags: [
      "Next.js",
      "Firebase",
      "Firestore",
      "Tailwind",
      "SaaS",
    ],
    category: "SaaS",
  },
  {
    title: "Enterprise Lead Management System",
    description:
      "A secure CRM platform built for showroom sales teams with RBAC, Google authentication, dynamic lead forms, and automated lead capture workflows using Google Forms integration.",
    demo: null,
    code: null,
    images: [
      "/Dashboard.png",
      "/Manage-lead.png",
      "/create-lead.png",
      "/teamadmin.png",
    ],
    tags: [
      "Next.js",
      "Firebase",
      "Firestore",
      "RBAC",
      "Cloud Functions",
      "CRM",
    ],
    note: "Screenshots only – internal enterprise CRM system",
    category: "Systems",
  },
  {
    title: "Blog & Content Management Platform",
    description:
      "A modern content platform with authentication, role-based access, post creation, comments, and admin moderation designed for scalable publishing workflows.",
    demo: "https://blog-platform-frontend-v7r5.onrender.com",
    code:
      "https://github.com/adhi28snsct/blog-platform",
    image: "/Blog-platform.png",
    tags: [
      "React",
      "Node.js",
      "MongoDB",
      "JWT",
      "Express",
    ],
    category: "Web Applications",
  },
  {
    title: "Excel Analytics & Reporting Platform",
    description:
      "A full-stack analytics platform for uploading Excel files, generating interactive charts, and exporting insights through downloadable reports.",
    demo:
      "https://excel-analytics-platform-react.onrender.com",
    code:
      "https://github.com/adhi28snsct/Excel-Analytics-platform",
    image: "/Excel-analytics.png",
    tags: [
      "React",
      "Node.js",
      "MongoDB",
      "Chart.js",
      "Express",
    ],
    category: "Web Applications",
  },
  {
    title: "Interior Design & Architecture Studio",
    description:
      "A visual-first client showcase and inquiry platform crafted for an interior design studio. Features immersive project galleries, fluid micro-interactions, seamless video walkthroughs, and responsive layouts tailored for high conversion.",
    demo: null,
    code: null,
    images: [
      "/interior 1.png",
      "/interior 2.png",
      "/interior 3.png",
    ],
    video: "/interior 4.mp4",
    videos: [
      "/interior 4.mp4",
    ],
    tags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "UI/UX Design",
    ],
    note: "Client Project • Immersive Studio Portfolio",
    category: "Client Works",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "SaaS", "Client Works", "Systems", "Web Applications"];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !scrollContainerRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const container = scrollContainerRef.current;
      
      // Calculate total horizontal distance to scroll
      const scrollWidth = container.scrollWidth - window.innerWidth + 160;

      if (scrollWidth > 0) {
        gsap.to(container, {
          x: -scrollWidth,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${scrollWidth + 300}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full min-h-screen bg-[#0b0b0d] text-white overflow-hidden flex flex-col justify-between py-20 select-none border-t border-white/10"
    >
      {/* Subtle Central Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4FF00]/5 rounded-full blur-[160px] pointer-events-none" />

      {/* TOP HEADER AREA */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full mb-10 shrink-0">
        
        {/* Tag Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-[10px] font-mono uppercase tracking-[0.3em] text-[#D4FF00] mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#D4FF00]" />
          <span>02 / SELECTED WORKS & CASE STUDIES</span>
        </div>

        {/* Header Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-sora font-extrabold tracking-tighter text-white leading-[1.02]">
              BUILT TO PERFORM, <br />
              <span className="text-[#D4FF00]">MADE TO SCALE.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-6">
            <p className="text-white/70 text-sm sm:text-base font-normal leading-relaxed lg:text-right">
              A curated collection of production SaaS applications, enterprise CRM systems, and high-converting web applications.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full border border-white/15 bg-[#141416]/80 backdrop-blur-md">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs font-sora font-bold rounded-full transition-all duration-300 ${
                    filter === cat
                      ? "bg-[#D4FF00] text-black shadow-[0_0_20px_rgba(212,255,0,0.3)]"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* HORIZONTAL SCROLL CONTAINER (GSAP ScrollTrigger Pinned) */}
      <div className="w-full flex-1 flex items-center overflow-hidden my-auto">
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-8 px-6 sm:px-12 w-max transition-transform will-change-transform"
        >
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.title} {...project} index={idx} />
          ))}

          {/* END CARD CTA */}
          <div className="w-[280px] sm:w-[340px] lg:w-[380px] h-[440px] sm:h-[540px] lg:h-[600px] rounded-[2.5rem] bg-[#141416] border border-white/10 flex flex-col justify-center items-center p-8 text-center shrink-0">
            <div className="w-16 h-16 rounded-full bg-[#D4FF00] text-black flex items-center justify-center mb-6 shadow-xl">
              <ArrowRight className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-sora font-extrabold text-white mb-2">
              Have a Project in Mind?
            </h3>
            <p className="text-xs text-white/60 mb-8 max-w-xs">
              Let's engineer your web app or SaaS platform with state-of-the-art UI/UX and scalable cloud systems.
            </p>
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-full bg-[#D4FF00] text-black font-sora font-extrabold text-xs uppercase tracking-wider transition-all hover:scale-105"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}