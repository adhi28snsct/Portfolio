import React from "react";
import { 
  Code2, 
  GraduationCap, 
  Cloud, 
  CheckCircle2, 
  MapPin, 
  Briefcase, 
  Terminal,
  ChevronRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function About() {
  // Skills & highlights (Original Content Preserved)
  const skills = [
    {
      icon: Code2,
      text: "Strong in React, Next.js, and modern UI engineering",
    },
    {
      icon: GraduationCap,
      text: "Experience with Tailwind CSS, Figma, and responsive design",
    },
    {
      icon: Cloud,
      text: "Hands-on with Firebase, REST APIs, and cloud deployments",
    },
    {
      icon: CheckCircle2,
      text: "Focus on performance, accessibility (a11y), and clean code",
    },
  ];

  // Quick facts (Original Content Preserved)
  const quickInfo = [
    {
      label: "Location",
      value: "India",
      icon: MapPin,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Available For",
      value: "Freelance / Remote / Full-Time",
      icon: Briefcase,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Specialization",
      value: "Full Stack Web Development",
      icon: Code2,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Tech Stack",
      value: "React, Next.js, Node.js, MongoDB, Firebase",
      icon: Terminal,
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-white relative">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start">
        
        {/* LEFT CONTENT */}
        <div className="lg:col-span-7">
          <div className="flex flex-col items-start">
            <Badge variant="outline" className="mb-4 border-indigo-100 bg-indigo-50/50 text-indigo-600 text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-md">
              Biography
            </Badge>

            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tighter mb-8">
              About Me
            </h2>

            <div className="space-y-6 text-zinc-600 text-lg leading-relaxed">
              <p>
                I’m a{" "}
                <strong className="text-zinc-900 font-semibold underline decoration-indigo-100 decoration-4 underline-offset-4">
                  Full Stack Web Developer
                </strong>{" "}
                with hands-on experience building and deploying{" "}
                <strong className="text-zinc-900 font-semibold">
                  production-ready web applications
                </strong>{" "}
                using modern JavaScript frameworks and cloud technologies. I enjoy
                turning real-world problems into scalable, maintainable software
                with clean UI and well-structured backend systems.
              </p>

              <p>
                I’ve built and deployed multiple full-stack projects, including a{" "}
                <strong className="text-zinc-900 font-semibold">Blog Platform</strong>,{" "}
                <strong className="text-zinc-900 font-semibold ml-1">
                  Excel Analytics Platform
                </strong>, and a{" "}
                <strong className="text-zinc-900 font-semibold ml-1">
                  Lead Management System
                </strong>. My work includes authentication, REST API development, database
                design, and end-to-end cloud deployment.
              </p>

              <p className="text-base text-zinc-500">
                I have hands-on experience with{" "}
                <strong className="text-zinc-800 font-medium">Next.js</strong> for building modern,
                scalable web applications and{" "}
                <strong className="text-zinc-800 font-medium">Firebase</strong> for authentication,
                real-time data, and backend services. I focus on writing clean,
                readable code and building fast, user-friendly interfaces.
              </p>
            </div>

            <ul className="mt-10 grid sm:grid-cols-2 gap-4 w-full">
              {skills.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li 
                    key={index} 
                    className="flex items-start p-4 rounded-xl border border-zinc-100 bg-zinc-50/30 hover:bg-white hover:shadow-sm transition-all group"
                  >
                    <Icon className="w-5 h-5 text-indigo-500 mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-zinc-700 leading-tight">
                      {item.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* RIGHT INFO CARD */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="bg-white rounded-3xl p-8 border border-zinc-200 shadow-[0_20px_50px_rgba(0,0,0,0.03)] relative overflow-hidden group transition-all duration-500 hover:shadow-indigo-500/5">
            {/* Corner Decorative Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/50 rounded-bl-[4rem] -z-10 group-hover:bg-indigo-100/50 transition-colors" />

            <h3 className="text-xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
              Developer Quick Facts
            </h3>

            <div className="space-y-5">
              {quickInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center justify-between group/item"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center transition-transform group-hover/item:rotate-6`}>
                        <Icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none mb-1.5">
                          {item.label}
                        </p>
                        <p className="text-sm font-bold text-zinc-800 tracking-tight leading-none">
                          {item.value}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-200 group-hover/item:text-indigo-400 transition-colors" />
                  </div>
                );
              })}
            </div>

            {/* Bottom Status Badge */}
            <div className="mt-8 pt-6 border-t border-zinc-100">
               <div className="flex items-center justify-center gap-2 p-3 bg-zinc-900 rounded-xl text-white shadow-lg transition-transform hover:scale-[1.02]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Live & Ready to work</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}