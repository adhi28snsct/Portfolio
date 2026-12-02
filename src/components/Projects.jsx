import React, { useState, useRef, useEffect, useCallback } from "react";
import ProjectCard from "./ProjectCard";
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import gsap from "gsap";

const projects = [
  {
    id: "adaptweb",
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
    id: "cost-calculator",
    title: "AdaptWeb Cost Calculator",
    description:
      "An interactive project cost estimation and scoping tool engineered for AdaptWeb. Enables clients to configure dynamic feature matrices with real-time price estimation, instant PDF quote generation, auto-email delivery, and automated lead synchronization.",
    demo: "https://calculator.adaptweb.in",
    code: null,
    images: ["/cost cals landing page.png"],
    video: "/cost cals.mp4",
    videos: ["/cost cals.mp4", "/cost cals 2.mp4"],
    tags: ["Next.js", "Firebase", "Tailwind", "Framer Motion", "SaaS"],
    note: "+60% Sales Funnel Conversion • Self-Serve Scoping & Auto PDF Quotes",
    category: "SaaS",
  },
  {
    id: "salon-system",
    title: "Salon Management & Booking SaaS",
    description:
      "A SaaS-based salon booking platform that helps businesses manage appointments, services, and customers efficiently. Features a public booking interface, admin dashboard, and automated notifications to reduce missed appointments and improve operations.",
    demo: "https://salon-system--saloon-management-a5bd6.us-central1.hosted.app",
    images: [
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_.png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_ (1).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments (1).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments (3).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments.png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_saloon_b15-adhithya-a-jefs.png",
    ],
    video:
      "https://ik.imagekit.io/adhithya/SaloonManagement%20/Screen%20Recording%202026-05-06%20201333.mp4?updatedAt=1778142227018",
    tags: ["Next.js", "Firebase", "Firestore", "Tailwind", "SaaS"],
    category: "SaaS",
  },
  {
    id: "enterprise-lms",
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
    id: "blog-platform",
    title: "Blog & Content Management Platform",
    description:
      "A modern content platform with authentication, role-based access, post creation, comments, and admin moderation designed for scalable publishing workflows.",
    demo: "https://blog-platform-frontend-v7r5.onrender.com",
    code: "https://github.com/adhi28snsct/blog-platform",
    image: "/Blog-platform.png",
    tags: ["React", "Node.js", "MongoDB", "JWT", "Express"],
    category: "Web Applications",
  },
  {
    id: "excel-analytics",
    title: "Excel Analytics & Reporting Platform",
    description:
      "A full-stack analytics platform for uploading Excel files, generating interactive charts, and exporting insights through downloadable reports.",
    demo: "https://excel-analytics-platform-react.onrender.com",
    code: "https://github.com/adhi28snsct/Excel-Analytics-platform",
    image: "/Excel-analytics.png",
    tags: ["React", "Node.js", "MongoDB", "Chart.js", "Express"],
    category: "Web Applications",
  },
  {
    id: "interior-studio",
    title: "Interior Design & Architecture Studio",
    description:
      "A visual-first client showcase and inquiry platform crafted for an interior design studio. Features immersive project galleries, fluid micro-interactions, seamless video walkthroughs, and responsive layouts tailored for high conversion.",
    demo: null,
    code: null,
    images: ["/interior 1.png", "/interior 2.png", "/interior 3.png"],
    video: "/interior 4.mp4",
    videos: ["/interior 4.mp4"],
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
  const stageRef = useRef(null);
  const [filter, setFilter] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const wheelLockTimer = useRef(null);

  const categories = [
    "All",
    "SaaS",
    "Client Works",
    "Systems",
    "Web Applications",
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  // Switch to slide with smooth right-to-left or left-to-right GSAP animation
  const goToSlide = useCallback(
    (newIndex, direction = "next") => {
      if (isAnimating || newIndex === currentIndex || newIndex < 0 || newIndex >= filteredProjects.length) {
        return;
      }

      setIsAnimating(true);
      const stage = stageRef.current;
      if (!stage) {
        setCurrentIndex(newIndex);
        setIsAnimating(false);
        return;
      }

      const currentSlideEl = stage.querySelector(`[data-slide-index="${currentIndex}"]`);
      const nextSlideEl = stage.querySelector(`[data-slide-index="${newIndex}"]`);

      const outX = direction === "next" ? "-100%" : "100%";
      const inStartX = direction === "next" ? "100%" : "-100%";

      const tl = gsap.timeline({
        onComplete: () => {
          setCurrentIndex(newIndex);
          setIsAnimating(false);
        },
      });

      if (currentSlideEl && nextSlideEl) {
        // Prepare next slide position off-screen
        gsap.set(nextSlideEl, {
          x: inStartX,
          opacity: 1,
          scale: 0.96,
          zIndex: 20,
          display: "flex",
          pointerEvents: "auto",
        });

        tl.to(currentSlideEl, {
          x: outX,
          scale: 0.94,
          opacity: 0.2,
          duration: 0.6,
          ease: "power3.inOut",
        }).to(
          nextSlideEl,
          {
            x: "0%",
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "power3.inOut",
          },
          "-=0.5"
        );
      } else {
        setCurrentIndex(newIndex);
        setIsAnimating(false);
      }
    },
    [currentIndex, isAnimating, filteredProjects.length]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < filteredProjects.length - 1) {
      goToSlide(currentIndex + 1, "next");
    }
  }, [currentIndex, filteredProjects.length, goToSlide]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1, "prev");
    }
  }, [currentIndex, goToSlide]);

  // Reset slide on category change
  useEffect(() => {
    setCurrentIndex(0);
  }, [filter]);

  // Handle scroll wheel inside projects container
  const handleWheel = (e) => {
    // If scrolling down on the last slide, let page scroll down naturally
    if (e.deltaY > 30) {
      if (currentIndex < filteredProjects.length - 1) {
        e.preventDefault();
        if (!isAnimating && !wheelLockTimer.current) {
          handleNext();
          wheelLockTimer.current = setTimeout(() => {
            wheelLockTimer.current = null;
          }, 600);
        }
      }
    } else if (e.deltaY < -30) {
      // If scrolling up on the first slide, let page scroll up naturally
      if (currentIndex > 0) {
        e.preventDefault();
        if (!isAnimating && !wheelLockTimer.current) {
          handlePrev();
          wheelLockTimer.current = setTimeout(() => {
            wheelLockTimer.current = null;
          }, 600);
        }
      }
    }
  };

  // Handle touch swipe for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const deltaX = touchStartX.current - e.changedTouches[0].clientX;
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 40) {
      if (deltaX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[#0b0b0d] text-white py-12 sm:py-16 px-4 sm:px-8 lg:px-12 select-none border-t border-white/10 overflow-hidden flex flex-col justify-between min-h-[92vh] sm:min-h-screen"
    >
      {/* Central Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#D4FF00]/5 rounded-full blur-[220px] pointer-events-none" />

      {/* ── TOP BAR: TAG & CATEGORY FILTERS ── */}
      <div className="relative z-20 w-full max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 mb-6 sm:mb-8">
        
        {/* Section Tag & Hint */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4FF00]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4FF00]" />
            <span>02 / SELECTED WORKS</span>
          </div>
          <span className="hidden md:inline text-xs font-mono text-zinc-400">
            • Scroll or click arrows to slide
          </span>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full border border-white/15 bg-[#141416]/90 backdrop-blur-md">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-sora font-bold rounded-full transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                  filter === cat
                    ? "bg-[#D4FF00] text-black shadow-md shadow-[#D4FF00]/20"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full ${
                    filter === cat
                      ? "bg-black/25 text-black font-extrabold"
                      : "bg-white/10 text-zinc-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

      </div>

      {/* ── CENTER STAGE: SLIDING PROJECT CARDS WITH SIDE CONTROLS ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex-1 flex items-center justify-center">
        
        {/* Left Arrow Button */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          aria-label="Previous project"
          className={`hidden sm:flex absolute -left-4 lg:-left-6 z-30 w-12 h-12 rounded-full border items-center justify-center transition-all duration-300 ${
            currentIndex === 0
              ? "opacity-20 border-white/10 text-white cursor-not-allowed"
              : "opacity-80 hover:opacity-100 bg-[#18181b] border-white/20 hover:border-[#D4FF00] text-white hover:text-[#D4FF00] hover:scale-110 shadow-xl cursor-pointer"
          }`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Stage Container */}
        <div
          ref={stageRef}
          className="relative w-full max-w-5xl h-auto min-h-[500px] sm:min-h-[540px] flex items-center justify-center overflow-hidden"
        >
          {filteredProjects.map((project, idx) => {
            const isCurrent = idx === currentIndex;

            return (
              <div
                key={project.id || project.title}
                data-slide-index={idx}
                className={`w-full transition-all duration-500 will-change-transform ${
                  isCurrent
                    ? "relative z-20 flex opacity-100 pointer-events-auto"
                    : "absolute inset-0 z-10 hidden opacity-0 pointer-events-none"
                }`}
              >
                <ProjectCard
                  {...project}
                  index={idx}
                  total={filteredProjects.length}
                  isActive={isCurrent}
                />
              </div>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={handleNext}
          disabled={currentIndex === filteredProjects.length - 1}
          aria-label="Next project"
          className={`hidden sm:flex absolute -right-4 lg:-right-6 z-30 w-12 h-12 rounded-full border items-center justify-center transition-all duration-300 ${
            currentIndex === filteredProjects.length - 1
              ? "opacity-20 border-white/10 text-white cursor-not-allowed"
              : "opacity-80 hover:opacity-100 bg-[#18181b] border-white/20 hover:border-[#D4FF00] text-white hover:text-[#D4FF00] hover:scale-110 shadow-xl cursor-pointer"
          }`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>

      </div>

      {/* ── BOTTOM BAR: SLIDE PROGRESS & NAVIGATION ── */}
      <div className="relative z-20 w-full max-w-6xl mx-auto flex items-center justify-between gap-4 shrink-0 mt-6 sm:mt-8 pt-4 border-t border-white/10">
        
        {/* Active Slide Counter & Dots */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-mono font-extrabold text-[#D4FF00]">
            {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1}
          </span>
          <div className="flex items-center gap-1.5">
            {filteredProjects.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i, i > currentIndex ? "next" : "prev")}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === i
                    ? "w-8 bg-[#D4FF00]"
                    : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>
          <span className="text-xs font-mono text-zinc-500">
            / {filteredProjects.length < 10 ? `0${filteredProjects.length}` : filteredProjects.length}
          </span>
        </div>

        {/* Mobile Next/Prev Buttons + Scroll Hint */}
        <div className="flex items-center gap-3">
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center disabled:opacity-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === filteredProjects.length - 1}
              className="w-8 h-8 rounded-full bg-[#D4FF00] text-black flex items-center justify-center disabled:opacity-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF00] animate-pulse" />
            <span>{currentIndex === filteredProjects.length - 1 ? "End of Projects" : "Scroll / Click Next →"}</span>
          </div>
        </div>

      </div>
    </section>
  );
}