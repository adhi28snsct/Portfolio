import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skills = [
  { name: "React", level: "Advanced" },
  { name: "Next.js", level: "Advanced" },
  { name: "JavaScript", level: "Advanced" },
  { name: "Node.js", level: "Intermediate" },
  { name: "Express.js", level: "Intermediate" },
  { name: "MongoDB", level: "Intermediate" },
  { name: "Firebase", level: "Intermediate" },
  { name: "Tailwind CSS", level: "Advanced" },
  { name: "Figma", level: "Basic" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Structural Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-zinc-50/50 -skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <div className="mx-auto max-w-5xl relative z-10">
        <div className="flex flex-col items-start mb-12">
          <Badge variant="outline" className="mb-4 border-zinc-200 bg-zinc-50 text-zinc-500 text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-md">
            Technical Stack
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tighter">
            Expertise
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, borderColor: "rgb(79 70 229 / 0.3)" }}
              className="group bg-white border border-zinc-100 rounded-2xl p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02),0_4px_6px_-2px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="h-10 w-10 rounded-xl bg-zinc-50 flex items-center justify-center border border-zinc-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors">
                  <span className="text-zinc-900 font-black text-sm group-hover:text-indigo-600">
                    {skill.name.charAt(0)}
                  </span>
                </div>
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md",
                  skill.level === "Advanced" ? "text-indigo-600 bg-indigo-50" : 
                  skill.level === "Intermediate" ? "text-zinc-600 bg-zinc-50" : 
                  "text-zinc-400 bg-transparent border border-zinc-100"
                )}>
                  {skill.level}
                </span>
              </div>

              <h3 className="text-lg font-bold text-zinc-900 tracking-tight">
                {skill.name}
              </h3>
              
              {/* Progress Visualizer */}
              <div className="mt-4 h-1 w-full bg-zinc-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ 
                    width: skill.level === "Advanced" ? "100%" : 
                           skill.level === "Intermediate" ? "65%" : "35%" 
                  }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-indigo-600"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Helper for Tailwind class merging
function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}