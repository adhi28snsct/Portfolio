import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import CustomCursor from "./components/CustomCursor";
import { Navbar } from "./components/NavBar";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  // Lenis Smooth Scroll + GSAP ScrollTrigger Integration
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Anchor navigation scroll handler
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        const href = target.getAttribute("href");
        if (href && href !== "#") {
          e.preventDefault();
          const element = document.querySelector(href);
          if (element) {
            lenis.scrollTo(element, { offset: -20 });
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#EDECDA] text-[#111] font-sans selection:bg-[#FFFF23] selection:text-black">
      {/* Custom Desktop Interactive Cursor */}
      <CustomCursor />

      {/* Heynesh Fixed Left Sidebar (Desktop only) */}
      <Sidebar />

      {/* Top Floating Pill Navigation (Mobile/Tablet < lg) */}
      <Navbar />

      {/* 1. HERO SECTION: 100% Full Width (No left sidebar indentation on load) */}
      <Hero />

      {/* 2. SUBSEQUENT SECTIONS: Offset on desktop to give room to the fixed sidebar */}
      <div className="lg:pl-[300px] xl:pl-[320px] bg-[#EDECDA] transition-all duration-300">
        <main>
          <Experience />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
