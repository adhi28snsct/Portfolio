import React, { useEffect, useRef, useState } from "react";
import {
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroSectionRef = useRef(null);
  const titleRef = useRef(null);
  const photoRef = useRef(null);
  const headlineRef = useRef(null);
  const leftCardsRef = useRef(null);
  const rightCardRef = useRef(null);
  const buttonsRef = useRef(null);
  const navLeftRef = useRef(null);
  const navRightRef = useRef(null);

  const [imgSrc, setImgSrc] = useState("/photo-nobg.png");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    const ctx = gsap.context(() => {
      // 1. Initial Page Load Entrance Animation
      const entryTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      entryTl
        .fromTo(
          titleRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 1 }
        )
        .fromTo(
          photoRef.current,
          { opacity: 0, y: 50, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9 },
          "-=0.6"
        )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          [leftCardsRef.current, rightCardRef.current, buttonsRef.current],
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          "-=0.4"
        );

      // 2. TRUE FLIP HERO → SIDEBAR SCROLL TRANSFORMATION
      if (isDesktop) {
        // Query Sidebar destination cards
        const sidebarEl = document.getElementById("heynesh-sidebar");
        const sidebarBrandEl = document.getElementById("sidebar-brand-card");
        const sidebarStatsEl = document.getElementById("sidebar-stats-card");
        const sidebarNavEl = document.getElementById("sidebar-nav-card");
        const sidebarCtaEl = document.getElementById("sidebar-cta-card");

        if (sidebarEl && sidebarStatsEl && sidebarCtaEl && leftCardsRef.current && buttonsRef.current) {
          // Measure actual DOM positions
          const heroStatsRect = leftCardsRef.current.getBoundingClientRect();
          const sidebarStatsRect = sidebarStatsEl.getBoundingClientRect();

          const heroCtaRect = buttonsRef.current.getBoundingClientRect();
          const sidebarCtaRect = sidebarCtaEl.getBoundingClientRect();

          const heroNavLeftRect = navLeftRef.current?.getBoundingClientRect();
          const sidebarNavRect = sidebarNavEl?.getBoundingClientRect();

          const sidebarBrandRect = sidebarBrandEl?.getBoundingClientRect();
          const heroPhotoRect = photoRef.current?.getBoundingClientRect();

          // Calculate exact FLIP transform deltas
          const statsDeltaX = sidebarStatsRect.left - heroStatsRect.left;
          const statsDeltaY = sidebarStatsRect.top - heroStatsRect.top;
          const statsScale = sidebarStatsRect.width / heroStatsRect.width;

          const ctaDeltaX = sidebarCtaRect.left - heroCtaRect.left;
          const ctaDeltaY = sidebarCtaRect.top - heroCtaRect.top;
          const ctaScale = sidebarCtaRect.width / heroCtaRect.width;

          const navDeltaX = sidebarNavRect && heroNavLeftRect ? sidebarNavRect.left - heroNavLeftRect.left : -100;
          const navDeltaY = sidebarNavRect && heroNavLeftRect ? sidebarNavRect.top - heroNavLeftRect.top : -100;

          const photoDeltaX = sidebarBrandRect && heroPhotoRect
            ? sidebarBrandRect.left + (sidebarBrandRect.width / 2) - (heroPhotoRect.left + heroPhotoRect.width / 2)
            : -200;

          // Main Pinned Morph Timeline
          const morphTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: "top top",
              end: "+=180%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          morphTl
            // [0.0 - 0.7]: Giant ADHITHYA Title moves upward and reduces
            .to(
              titleRef.current,
              {
                y: -180,
                scale: 0.72,
                opacity: 0,
                filter: "blur(6px)",
                duration: 0.7,
                ease: "power2.inOut",
              },
              0.05
            )
            // [0.0 - 0.45]: Overlaid headline dissolves away
            .to(
              headlineRef.current,
              {
                y: -50,
                opacity: 0,
                scale: 0.92,
                duration: 0.45,
                ease: "power2.inOut",
              },
              0.05
            )
            // [0.1 - 0.75]: Portrait scales down and travels toward the left sidebar header
            .to(
              photoRef.current,
              {
                x: photoDeltaX * 0.65,
                y: -60,
                scale: 0.45,
                opacity: 0,
                filter: "blur(12px)",
                duration: 0.75,
                ease: "power2.inOut",
              },
              0.1
            )
            // [0.1 - 0.8]: Hero Stats physically travel & scale directly into #sidebar-stats-card
            .to(
              leftCardsRef.current,
              {
                x: statsDeltaX,
                y: statsDeltaY,
                scale: statsScale,
                transformOrigin: "top left",
                duration: 0.8,
                ease: "power2.inOut",
              },
              0.1
            )
            // [0.15 - 0.75]: Hero CTA buttons physically travel & scale directly into #sidebar-cta-card
            .to(
              buttonsRef.current,
              {
                x: ctaDeltaX,
                y: ctaDeltaY,
                scale: ctaScale,
                transformOrigin: "top left",
                duration: 0.8,
                ease: "power2.inOut",
              },
              0.15
            )
            // [0.15 - 0.7]: Hero bottom left nav travels toward #sidebar-nav-card
            .to(
              navLeftRef.current,
              {
                x: navDeltaX,
                y: navDeltaY,
                scale: 0.9,
                opacity: 0,
                duration: 0.65,
                ease: "power2.inOut",
              },
              0.15
            )
            // [0.15 - 0.6]: Right traits card & right nav glide toward sidebar
            .to(
              [rightCardRef.current, navRightRef.current],
              {
                x: -160,
                y: 40,
                scale: 0.85,
                opacity: 0,
                duration: 0.55,
                ease: "power2.inOut",
              },
              0.15
            )
            // [0.55 - 0.9]: Permanent Sidebar shell fades in seamlessly right as elements reach their destination
            .fromTo(
              sidebarEl,
              {
                opacity: 0,
                pointerEvents: "none",
              },
              {
                opacity: 1,
                pointerEvents: "auto",
                duration: 0.4,
                ease: "power2.out",
              },
              0.55
            )
            // [0.75 - 0.95]: Fade out moving surrogates as sidebar takes over cleanly
            .to(
              [leftCardsRef.current, buttonsRef.current],
              {
                opacity: 0,
                duration: 0.25,
                ease: "power1.out",
              },
              0.75
            );
        }
      } else {
        // Mobile fallback
        gsap.to(photoRef.current, {
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: -40,
          opacity: 0,
        });
      }
    }, heroSectionRef);

    // Refresh coordinates on resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroSectionRef}
      id="hero"
      className="relative w-full h-screen bg-[#EDECDA] text-[#111] overflow-hidden flex flex-col justify-between select-none px-6 sm:px-10 lg:px-12 py-6"
    >
      {/* ══════════════════════════════════════════
          1. GIANT NEON YELLOW BACKGROUND TEXT "ADHITHYA"
          ══════════════════════════════════════════ */}
      <div
        ref={titleRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden"
      >
        <h1 className="text-[20vw] lg:text-[19vw] font-sora font-extrabold text-[#FFFF23] leading-none tracking-[-0.04em] uppercase text-center whitespace-nowrap select-none drop-shadow-[0_0_90px_rgba(255,255,35,0.22)]">
          ADHITHYA
        </h1>
      </div>

      {/* ══════════════════════════════════════════
          2. CENTER PORTRAIT PHOTO (Elevated Higher) & HEADLINE
          ══════════════════════════════════════════ */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-10">
        <div
          ref={photoRef}
          className="relative w-[440px] sm:w-[540px] md:w-[620px] lg:w-[700px] xl:w-[760px] h-[90vh] max-h-[90vh] mb-12 sm:mb-16 lg:mb-20 flex flex-col items-center justify-end"
        >
          {/* Portrait Image */}
          <img
            src={imgSrc}
            onError={() => setImgSrc("/photo.jpg")}
            alt="Adhithya A"
            className="w-full h-full object-contain object-bottom filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)] relative z-10"
          />

          {/* Overlaid Headline on the Shirt/Chest (Below chin & face so face is 100% visible) */}
          <div
            ref={headlineRef}
            className="absolute bottom-16 sm:bottom-20 lg:bottom-24 left-0 right-0 z-20 pointer-events-auto text-center w-full px-4"
          >
            <h2 className="text-[2rem] sm:text-[2.8rem] lg:text-[3.5rem] font-sora font-extrabold text-white leading-[0.92] tracking-[-0.04em] drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)] text-center">
              Full Stack,
              <br />
              <span className="text-white">Turning ideas into </span>
              <br />
              <span className="text-white">digital products..</span>
            </h2>
          </div>

          {/* 2 Action Buttons placed cleanly below the picture */}
          <div
            ref={buttonsRef}
            className="absolute -bottom-8 sm:-bottom-10 left-0 right-0 z-30 pointer-events-auto flex items-center justify-center gap-3 w-full px-4"
          >
            <a
              href="#contact"
              className="px-7 sm:px-8 py-3.5 rounded-2xl bg-[#FFFF23] text-[#111] font-sora font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#111] hover:text-[#FFFF23] transition-all duration-300 shadow-md active:scale-95 text-center"
            >
              Book a Call
            </a>
            <a
              href="#about"
              className="px-7 sm:px-8 py-3.5 rounded-2xl bg-[#FFFF23] text-[#111] font-sora font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#111] hover:text-[#FFFF23] transition-all duration-300 shadow-md active:scale-95 text-center"
            >
              About Me
            </a>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          3. STATS CARDS & TRAITS PILL CARD
          ══════════════════════════════════════════ */}
      <div className="relative z-20 flex flex-col justify-between h-full pointer-events-none max-w-[1440px] mx-auto w-full">
        {/* Top Spacer */}
        <div className="flex justify-between items-center w-full" />

        {/* Lower-Middle Canvas: Stats Cards positioned BELOW the giant letters */}
        <div className="flex items-end justify-between w-full mt-auto mb-16 px-2">
          {/* Left Floating Cards: 10+ Projects & 3+ Years Exp */}
          <div
            ref={leftCardsRef}
            className="hidden lg:flex flex-col gap-3 pointer-events-auto w-[230px] xl:w-[250px]"
          >
            {/* Card 1: 10+ Projects */}
            <div className="bg-[#E4E3CF]/75 backdrop-blur-xl border border-[#111]/[0.08] rounded-[1.6rem] p-3.5 flex items-center gap-3.5 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-[#FFFF23] flex items-center justify-center text-[#111] shrink-0 font-sora font-extrabold text-xl shadow-sm">
                <Zap className="w-6 h-6 fill-[#111] text-[#111]" />
              </div>
              <div>
                <div className="text-xl font-sora font-extrabold text-[#111] leading-none">
                  10+
                </div>
                <div className="text-[11px] font-sora font-semibold text-[#111]/70 mt-0.5">
                  Projects
                </div>
              </div>
            </div>

            {/* Card 2: 1+ Years Experience */}
            <div className="bg-[#E4E3CF]/75 backdrop-blur-xl border border-[#111]/[0.08] rounded-[1.6rem] p-3.5 flex items-center gap-3.5 shadow-sm">
              <div className="text-2xl font-sora font-extrabold text-[#FFFF23] bg-[#111] w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 leading-none">
                1
              </div>
              <div>
                <div className="text-xs font-sora font-extrabold text-[#111] leading-snug">
                  Years of
                </div>
                <div className="text-[11px] font-sora font-semibold text-[#111]/70">
                  experience
                </div>
              </div>
            </div>
          </div>

          {/* Right Floating Card: Traits Glass Pill */}
          <div
            ref={rightCardRef}
            className="hidden lg:flex flex-col gap-2 bg-[#E4E3CF]/75 backdrop-blur-xl border border-[#111]/[0.08] rounded-[1.8rem] p-4 w-[185px] shadow-sm pointer-events-auto"
          >
            <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#111]">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFFF23] flex items-center justify-center text-[9px]">●</span>
              <span>Creative</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#111]">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFFF23] flex items-center justify-center text-[9px]">●</span>
              <span>Reliable</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#111]">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFFF23] flex items-center justify-center text-[9px]">●</span>
              <span>Strategist</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#111]">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFFF23] flex items-center justify-center text-[9px]">●</span>
              <span>Builder</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-sora font-bold text-[#111]">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFFF23] flex items-center justify-center text-[9px]">●</span>
              <span>Efficient</span>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            4. BOTTOM HORIZONTAL STRIP: NAV & TAGLINES
            ══════════════════════════════════════════ */}
        <div className="flex flex-col sm:flex-row items-end justify-between gap-6 w-full pb-1">
          {/* Bottom Left Nav & Subtitle */}
          <div ref={navLeftRef} className="flex flex-col gap-1.5 pointer-events-auto max-w-xs">
            <div className="flex items-center gap-3 text-xs font-sora font-extrabold text-[#111] uppercase tracking-wider">
              <a href="#hero" className="hover:text-[#111] transition-colors">HOME</a>
              <span className="text-[#111]/30">|</span>
              <a href="#experience" className="hover:text-[#111] transition-colors">EXPERIENCE</a>
              <span className="text-[#111]/30">|</span>
              <a href="#about" className="hover:text-[#111] transition-colors">ABOUT ME</a>
            </div>
            <p className="text-[11px] font-sora font-medium text-[#111]/70 leading-relaxed">
              The Full Stack Developer.
              <br />
              That's Adhithya.
            </p>
          </div>

          {/* Bottom Right Nav & Pitch */}
          <div ref={navRightRef} className="hidden lg:flex flex-col items-end gap-1.5 pointer-events-auto text-right max-w-sm">
            <div className="flex items-center gap-3 text-xs font-sora font-extrabold text-[#111] uppercase tracking-wider">
              <a href="#projects" className="hover:text-[#111] transition-colors">PROJECTS</a>
              <span className="text-[#111]/30">|</span>
              <a href="#skills" className="hover:text-[#111] transition-colors">SKILLS</a>
              <span className="text-[#111]/30">|</span>
              <a href="#contact" className="hover:text-[#111] transition-colors">CONTACT</a>
            </div>
            <p className="text-[11px] font-sora font-medium text-[#111]/70 leading-relaxed">
              Working closely with your team to deliver digital builds that merge creativity, technical excellence, and long-term value.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}