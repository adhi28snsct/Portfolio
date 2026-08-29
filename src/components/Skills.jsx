import React, { useEffect, useRef } from "react";
import { Sparkles, Code2, Database, Cloud, Terminal, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const techCategories = [
  {
    number: "01",
    title: "Frontend Engineering",
    skills: ["React", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "HTML5/CSS3"],
    desc: "Building interactive, accessible, and ultra-fast user interfaces with modern React ecosystems.",
  },
  {
    number: "02",
    title: "Backend & Cloud",
    skills: ["Node.js", "Express.js", "Firebase", "Firestore", "REST APIs", "MongoDB"],
    desc: "Engineering secure APIs, real-time database synchronization, and scalable server architectures.",
  },
  {
    number: "03",
    title: "DevOps & Deployment",
    skills: ["Vercel", "Render", "Cloud Functions", "Git / GitHub", "ImageKit CDN", "SEO Optimization"],
    desc: "Automated CI/CD deployment pipelines, asset delivery optimization, and search engine structure.",
  },
];

const marqueeItems = [
  "REACT", "NEXT.JS", "TAILWIND CSS", "FIREBASE", "NODE.JS", "EXPRESS.JS", 
  "MONGODB", "REST APIS", "FRAMER MOTION", "TYPESCRIPT", "VERCEL", "GIT"
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-row", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-32 bg-[#080808] text-white relative overflow-hidden"
    >
      {/* Top Hairline Separator */}
      <div className="absolute top-0 inset-x-0 h-px bg-white/10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* EDITORIAL HEADER */}
        <div className="mb-20 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FFFF23]/20 bg-[#FFFF23]/5 text-[10px] font-mono uppercase tracking-[0.3em] text-[#FFFF23] mb-6">
            <Sparkles className="w-3 h-3 text-[#FFFF23]" />
            <span>03 / TECHNICAL CAPABILITIES</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-sora font-extrabold tracking-tighter text-white leading-[1.02]">
            TECH STACK & <span className="gradient-heading-yellow">EXPERTISE</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400 font-light leading-relaxed max-w-2xl">
            A production-tested technology stack focused on building resilient, performant, and scalable modern web platforms.
          </p>
        </div>

        {/* INFINITE MARQUEE TICKER STRIP */}
        <div className="mb-20 overflow-hidden border-y border-white/10 bg-[#121212] py-5 relative">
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

        {/* LARGE EDITORIAL SKILLS ROWS (INSTEAD OF CARDS) */}
        <div className="space-y-12">
          {techCategories.map((cat) => (
            <div
              key={cat.title}
              className="skill-row pt-10 border-t border-white/10 grid lg:grid-cols-12 gap-8 items-start group"
            >
              {/* Category Number & Title */}
              <div className="lg:col-span-4 flex items-start gap-4">
                <span className="text-sm font-mono text-[#FFFF23] font-bold mt-1">
                  {cat.number}.
                </span>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-sora font-extrabold text-white group-hover:text-[#FFFF23] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light mt-2 max-w-sm">
                    {cat.desc}
                  </p>
                </div>
              </div>

              {/* Skills Tags List */}
              <div className="lg:col-span-8 flex flex-wrap gap-3 items-center">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm font-sora font-semibold text-zinc-200 bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl hover:border-[#FFFF23] hover:text-[#FFFF23] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}