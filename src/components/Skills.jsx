// src/components/Skills.jsx
import React from "react";
import { motion } from "framer-motion";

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
    <section id="skills" className="py-16 px-6 md:px-12 bg-slate-50">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-900">
          Skills
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              whileHover={{ y: -4 }}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-base font-semibold text-gray-900">
                {skill.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {skill.level}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
