import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, Sparkles, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "What types of web products and SaaS applications do you build?",
    answer:
      "I specialize in custom full-stack web applications, SaaS platforms, digital product studios (like AdaptWeb), business calculators, CRM lead intake platforms, and salon/appointment booking engines. My primary stack is Next.js, React, Node.js, Firebase, and MongoDB.",
  },
  {
    question: "How long does a typical project take from start to production deployment?",
    answer:
      "Project timelines range depending on complexity. Standalone web platforms & calculators take 1–2 weeks, while full SaaS platforms with admin dashboards, authentication, and payment workflows take 3–5 weeks.",
  },
  {
    question: "How does the AdaptWeb Cost Calculator work for project scoping?",
    answer:
      "The AdaptWeb Cost Calculator is an interactive self-serve wizard built on Next.js and Firebase. It lets prospective clients select custom features, pages, and integrations to receive an instant real-time price estimation and downloadable automated PDF quote.",
  },
  {
    question: "Do you provide post-launch maintenance and optimization support?",
    answer:
      "Yes! I provide continuous post-launch support, performance optimizations, bug fixes, Lighthouse speed optimization, cloud database backups, and feature scaling.",
  },
  {
    question: "How do we get started working together?",
    answer:
      "Simply click the 'Book Call' or 'Contact' button, or copy my direct email. We'll schedule a quick 15-minute intro call to discuss your project scope, wireframes, tech requirements, and delivery schedule.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-28 bg-[#0D0D0D] text-white relative overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#FFFF23]/20 bg-[#FFFF23]/5 text-[10px] font-mono uppercase tracking-[0.3em] text-[#FFFF23] mb-4">
            <Sparkles className="w-3 h-3 text-[#FFFF23]" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-sora font-extrabold tracking-tighter text-white">
            FREQUENTLY ASKED <span className="gradient-heading-yellow">QUESTIONS</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-zinc-400 font-light max-w-xl">
            Everything you need to know about working together, project scoping, tech stack, and delivery workflows.
          </p>
        </div>

        {/* ACCORDION CONTAINER */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#161616] border-[#FFFF23]/40 shadow-[0_0_20px_rgba(255,255,35,0.08)]"
                    : "bg-[#121212] border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-sora font-bold text-base sm:text-lg text-white"
                >
                  <span className={isOpen ? "text-[#FFFF23]" : "text-white"}>
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen
                        ? "bg-[#FFFF23] text-black rotate-180"
                        : "bg-white/5 text-zinc-400"
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-zinc-400 leading-relaxed font-light border-t border-white/5 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* BOTTOM CALLOUT */}
        <div className="mt-16 text-center bg-[#161616] p-8 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h3 className="text-lg font-sora font-bold text-white">Have a specific question?</h3>
            <p className="text-xs text-zinc-400 mt-1">Get in touch directly for custom quotes and project discussions.</p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#FFFF23] hover:bg-[#E6E600] text-black font-sora font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Message</span>
          </a>
        </div>

      </div>
    </section>
  );
}
