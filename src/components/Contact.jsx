import React, { useState, useEffect, useRef } from "react";
import { Mail, MessageCircle, ArrowUpRight, Copy, Check, Sparkles, Send } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "adhithyaarul28@gmail.com";
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-headline-line", {
        y: "100%",
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-32 px-6 md:px-12 bg-[#f5f5f0] text-[#111111] relative overflow-hidden border-t border-[#111111]/10"
    >
      <div className="max-w-5xl mx-auto text-center relative z-10">
        
        {/* BADGE */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ccff00] text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#111111] mb-8 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
          <span>04 / LET'S CONNECT</span>
        </div>

        {/* DRAMATIC OVERSIZED TYPOGRAPHY HEADLINE */}
        <div className="mb-10 overflow-hidden">
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-sora font-extrabold tracking-tighter text-[#111111] leading-[0.98]">
            <span className="contact-headline-line block">HAVE A PROJECT OR</span>
            <span className="contact-headline-line block text-[#111111]/40 italic">OPPORTUNITY?</span>
          </h2>
        </div>

        {/* SUBTITLE */}
        <p className="text-base sm:text-xl text-[#111111]/70 mb-16 max-w-2xl mx-auto font-medium leading-relaxed">
          Open to freelance web development, full-stack product building, SaaS engineering, and remote software engineering roles.
        </p>

        {/* INTERACTIVE COPY EMAIL CARD */}
        <div className="bg-white p-6 sm:p-8 rounded-[2.5rem] border border-[#111111]/10 shadow-sm max-w-2xl mx-auto mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-[#111111]/30 transition-all">
          <div className="flex items-center gap-5 text-left">
            <div className="w-14 h-14 rounded-2xl bg-[#f5f5f0] border border-[#111111]/5 text-[#111111] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#111111]/50 font-bold uppercase tracking-widest mb-1">
                Direct Email
              </div>
              <div className="text-base sm:text-xl font-mono font-extrabold text-[#111111] tracking-tight">
                {email}
              </div>
            </div>
          </div>

          <button
            onClick={handleCopyEmail}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#ccff00] hover:bg-[#b8e600] active:scale-95 text-[#111111] font-sora font-extrabold text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-md transition-all border border-[#111111]/10"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Copied Email!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 stroke-[2.5]" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* ALTERNATIVE CONTACT LINKS */}
        <div className="grid gap-4 sm:grid-cols-2 max-w-2xl mx-auto">
          {/* WhatsApp */}
          <a
            href="https://wa.me/918072268570"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-6 bg-white border border-[#111111]/10 rounded-3xl hover:border-emerald-500/50 hover:bg-[#f8fdfa] transition-all group shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-mono text-[#111111]/50 font-bold uppercase tracking-widest">WhatsApp</div>
                <div className="text-sm font-sora font-extrabold text-[#111111]">+91 8072268570</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#111111]/30 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all stroke-[2.5]" />
          </a>

          {/* AdaptWeb Studio */}
          <a
            href="https://www.adaptweb.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-6 bg-white border border-[#111111]/10 rounded-3xl hover:border-[#111111]/30 hover:bg-[#fafafa] transition-all group shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#f5f5f0] text-[#111111] border border-[#111111]/5 flex items-center justify-center">
                <Send className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-mono text-[#111111]/50 font-bold uppercase tracking-widest">AdaptWeb Studio</div>
                <div className="text-sm font-sora font-extrabold text-[#111111]">adaptweb.in</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#111111]/30 group-hover:text-[#111111] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all stroke-[2.5]" />
          </a>
        </div>

        {/* RESPONSE METADATA */}
        <div className="mt-16 text-[10px] font-mono text-[#111111]/50 font-bold uppercase tracking-[0.2em]">
          ⚡ Based in India • Available Worldwide (Remote)
        </div>

      </div>
    </section>
  );
}