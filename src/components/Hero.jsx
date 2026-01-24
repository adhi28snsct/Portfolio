import React from "react";
import { motion } from "framer-motion";
import { MoveRight, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-[#FAFAFA] px-6 md:px-12 relative overflow-hidden pt-20">
      {/* Background Accents - Subtle Blue/Indigo tint */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-zinc-200/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center w-full relative z-10">
        <div className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge className="mb-6 border-zinc-200 bg-white text-indigo-600 text-[10px] uppercase tracking-[0.3em] px-4 py-1.5 rounded-full shadow-sm">
              Full Stack Developer
            </Badge>
          </motion.div>

          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="text-5xl md:text-7xl font-bold leading-[1.1] text-zinc-900 tracking-tighter">
            Hi, I’m <span className="text-indigo-600">Adhithya A</span>
          </motion.h1>

          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-8 text-lg md:text-xl text-zinc-600 max-w-2xl leading-relaxed font-normal">
            A passionate <span className="text-zinc-900 font-semibold underline decoration-indigo-500/30 underline-offset-4">Full Stack Developer</span> skilled in the MERN stack, Next.js, and Firebase. I build fast, scalable, and user-friendly web applications, and enjoy working on real-world ideas and products.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="h-14 px-8 rounded-2xl bg-zinc-900 text-white hover:bg-zinc-800 transition-all font-bold text-xs uppercase tracking-widest shadow-xl shadow-zinc-200">
              <a href="#projects" className="flex items-center gap-2">View My Projects <MoveRight className="w-4 h-4" /></a>
            </Button>
            <Button variant="outline" size="lg" asChild className="h-14 px-8 rounded-2xl border-zinc-300 bg-white text-zinc-600 hover:bg-zinc-50 transition-all font-bold text-xs uppercase tracking-widest shadow-sm">
              <a href="public/resume.pdf" target="_blank" className="flex items-center gap-2">Download Resume <FileText className="w-4 h-4 text-zinc-400" /></a>
            </Button>
          </motion.div>
        </div>

        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }} className="lg:col-span-5 hidden lg:block">
          <div className="relative group">
            {/* Subtle glow behind photo */}
            <div className="absolute -inset-4 bg-indigo-500/5 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative w-full aspect-[4/5] bg-white rounded-[2.5rem] overflow-hidden border border-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-4">
              <img src="/photo.jpg" alt="Adhithya A" className="w-full h-full object-cover rounded-[2rem] filter saturate-[0.85] transition-all duration-700 group-hover:saturate-100" />
              
              {/* Floating Status Card */}
              <div className="absolute bottom-8 left-8 right-8 p-4 bg-white/90 backdrop-blur-md border border-zinc-100 rounded-2xl shadow-lg">
                 <div className="flex items-center gap-3">
                   <div className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                   </div>
                   <div>
                     <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-0.5">Availability</p>
                     <p className="text-xs font-bold text-zinc-900 uppercase tracking-tight">Open for Jobs</p>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}