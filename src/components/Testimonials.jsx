import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Star, Quote, ExternalLink } from "lucide-react";

const testimonials = [
  {
    quote:
      "Adhithya has been an outstanding partner to work with. He communicates clearly, delivers high-quality code, and consistently resolves complex full-stack challenges quickly.",
    author: "Danette Beal",
    role: "VP of Marketing",
    company: "Alosant",
    link: "https://www.alosant.com/",
    rating: 5,
  },
  {
    quote:
      "I've been working with Adhithya on multiple projects and am always impressed by his fast turnaround, clean Next.js builds, and disciplined approach to user experience.",
    author: "Marko Ilic",
    role: "Founder",
    company: "see.design",
    link: "https://see.design/",
    rating: 5,
  },
  {
    quote:
      "Adhithya showed exceptional leadership on our website and calculator architecture. His structured approach and focus on performance ensured a reliable and scalable outcome.",
    author: "Bart-Jan Leyts",
    role: "CEO",
    company: "Autorank",
    link: "https://www.autorank.com/",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonial" className="py-28 bg-[#0D0D0D] text-white relative overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[400px] bg-[#FFFF23]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FFFF23]/20 bg-[#FFFF23]/5 text-[10px] font-mono uppercase tracking-[0.3em] text-[#FFFF23] mb-4">
            <Sparkles className="w-3 h-3 text-[#FFFF23]" />
            <span>Client Reviews & Feedback</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-sora font-extrabold tracking-tighter text-white leading-none">
            CLIENT <span className="gradient-heading-yellow">REVIEWS</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400 font-light leading-relaxed">
            Trusted by founders, agency leaders, and product teams for reliable web development.
          </p>
        </div>

        {/* TESTIMONIAL CARDS GRID */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#141414] p-8 rounded-[2.5rem] border border-white/10 shadow-2xl hover:border-[#FFFF23]/40 transition-all duration-500 flex flex-col justify-between group"
            >
              <div>
                {/* 5 STARS RATING */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FFFF23] text-[#FFFF23]" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-[#FFFF23]/20 mb-4 group-hover:text-[#FFFF23]/40 transition-colors" />

                <p className="text-zinc-300 text-sm leading-relaxed font-light mb-8 italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-sm font-sora font-bold text-white">
                    {item.author}
                  </div>
                  <div className="text-xs font-mono text-zinc-500 mt-0.5">
                    {item.role} • {item.company}
                  </div>
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-white/5 hover:bg-[#FFFF23] hover:text-black rounded-xl text-zinc-400 transition-all"
                  aria-label={item.company}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
