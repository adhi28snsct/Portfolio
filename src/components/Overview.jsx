import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Zap, LayoutGrid, ShieldCheck, MessageSquare, ArrowUpRight } from "lucide-react";

const valueCards = [
  {
    number: "01",
    title: "Tailored Engineering",
    description:
      "Custom web applications, SaaS platforms, and scoping tools built specifically around your brand and business workflow. No boilerplate templates — just clean, scalable software.",
    icon: LayoutGrid,
    tag: "Custom Solutions",
  },
  {
    number: "02",
    title: "Ultra-Fast Performance",
    description:
      "Engineered for sub-second load times, 100% Lighthouse performance scores, clean Next.js/React codebases, and zero bloat for optimal conversion rates.",
    icon: Zap,
    tag: "100% Lighthouse",
  },
  {
    number: "03",
    title: "Scalable Infrastructure",
    description:
      "Robust cloud backend integration using Firebase, Node.js, REST APIs, and MongoDB. Built with security, role-based access control (RBAC), and reliable growth in mind.",
    icon: ShieldCheck,
    tag: "Cloud & Security",
  },
  {
    number: "04",
    title: "Direct Collaboration",
    description:
      "Work directly with the engineer building your product. Clear milestones, transparent communication, rapid turnarounds, and direct access throughout development.",
    icon: MessageSquare,
    tag: "Fast Turnaround",
  },
];

export default function Overview() {
  return (
    <section id="overview" className="py-28 bg-[#0B0B0B] text-white relative overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Ambient Lighting Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#FFFF23]/5 blur-[170px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FFFF23]/20 bg-[#FFFF23]/5 text-[10px] font-mono uppercase tracking-[0.3em] text-[#FFFF23] mb-4">
            <Sparkles className="w-3 h-3 text-[#FFFF23]" />
            <span>Value Proposition & Standards</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-sora font-extrabold tracking-tighter text-white leading-none">
            WHAT YOU <span className="gradient-heading-yellow">GET</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400 font-light leading-relaxed">
            Every project is engineered to merge aesthetic elegance with high-performance code and long-term technical value.
          </p>
        </div>

        {/* 4-CARD VALUE GRID */}
        <div className="grid gap-8 md:grid-cols-2">
          {valueCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#141414] p-8 sm:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl hover:border-[#FFFF23]/50 transition-all duration-500 group flex flex-col justify-between relative overflow-hidden"
              >
                {/* Number Badge Watermark */}
                <div className="absolute top-6 right-8 text-5xl font-sora font-extrabold text-white/5 group-hover:text-[#FFFF23]/10 transition-colors pointer-events-none">
                  {card.number}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFFF23]/10 text-[#FFFF23] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>

                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-sora font-bold text-white mb-4 group-hover:text-[#FFFF23] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Standard #0{index + 1}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#FFFF23] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
