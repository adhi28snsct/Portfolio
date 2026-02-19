import React from "react";
import { motion } from "framer-motion";
import { MoveRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#FAFAFA] px-6 md:px-12 relative overflow-hidden pt-20"
    >
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-zinc-200/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center w-full relative z-10">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-6 border-zinc-200 bg-white text-indigo-600 text-[10px] uppercase tracking-[0.3em] px-4 py-1.5 rounded-full shadow-sm">
              Building Scalable Web Applications
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold leading-[1.1] text-zinc-900 tracking-tighter"
          >
            Hi, I’m <span className="text-indigo-600">Adhithya A</span>
          </motion.h1>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-4 text-2xl md:text-3xl font-semibold text-zinc-800 max-w-2xl"
          >
            I help startups & businesses build fast, modern web products
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-lg md:text-xl text-zinc-600 max-w-2xl leading-relaxed"
          >
            I’m a full-stack developer specializing in React, MERN stack, Next.js,
            and Firebase. I build scalable, secure, and user-friendly applications
            with a strong focus on clean UI, performance, and real-world usability.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Button
              asChild
              size="lg"
              className="h-14 px-8 rounded-2xl bg-zinc-900 text-white hover:bg-zinc-800 transition-all font-bold text-xs uppercase tracking-widest shadow-xl shadow-zinc-200"
            >
              <a href="#contact" className="flex items-center gap-2">
                Let’s Work Together <MoveRight className="w-4 h-4" />
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              asChild
              className="h-14 px-8 rounded-2xl border-zinc-300 bg-white text-zinc-600 hover:bg-zinc-50 transition-all font-bold text-xs uppercase tracking-widest shadow-sm"
            >
              <a href="#projects" className="flex items-center gap-2">
                View Projects
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 hidden lg:block"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-indigo-500/5 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative w-full aspect-[4/5] bg-white rounded-[2.5rem] overflow-hidden border border-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-4">
              <img
                src="/photo.jpg"
                alt="Adhithya A"
                className="w-full h-full object-cover rounded-[2rem] filter saturate-[0.85] transition-all duration-700 group-hover:saturate-100"
              />

              {/* Availability Card */}
              <div className="absolute bottom-8 left-8 right-8 p-4 bg-white/90 backdrop-blur-md border border-zinc-100 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-0.5">
                      Availability
                    </p>
                    <p className="text-xs font-bold text-zinc-900 uppercase tracking-tight">
                      Available for Projects
                    </p>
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
