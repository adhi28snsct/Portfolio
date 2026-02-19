import React from "react";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Excel Analytics & Reporting Platform",
    description:
      "A full-stack web platform that enables users to upload Excel files, analyze data visually, generate interactive charts, and export insights as downloadable PDF reports. Designed for non-technical users who need quick data insights without complex tools.",
    demo: "https://excel-analytics-platform-react.onrender.com",
    code: "https://github.com/adhi28snsct/Excel-Analytics-platform",
    image: "/Excel-analytics.png",
    tags: ["React", "Node.js", "MongoDB", "Chart.js", "Express"],
  },
  {
    title: "Blog & Content Management Platform",
    description:
      "A modern content platform with secure authentication, role-based access, post creation, comments, and admin moderation. Built for scalability and deployed with cloud infrastructure for real-world usage.",
    demo: "https://blog-platform-frontend-v7r5.onrender.com",
    code: "https://github.com/adhi28snsct/blog-platform",
    image: "/Blog-platform.png",
    tags: ["React", "Node.js", "MongoDB", "JWT", "Express"],
  },
  {
    title: "Enterprise Lead Management System",
    description:
      "A secure, role-based lead management system designed for sales teams. Features invite-only Google authentication, admin-controlled teams, real-time dashboards, automated email notifications, and strict Firestore security rules for internal operations.",
    demo: null,
    code: null,
    images: [
      "/Dashboard.png",
      "/Manage-lead.png",
      "/create-lead.png",
      "/teamadmin.png",
    ],
    tags: [
      "Next.js",
      "Firebase",
      "Firestore",
      "RBAC",
      "Cloud Functions",
    ],
    note: "Screenshots only – internal enterprise system",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-white">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-12 max-w-3xl">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Selected Projects
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            A collection of real-world web applications I’ve built, focusing on
            scalability, clean UI, and practical business use cases.
          </p>
        </div>

        {/* Projects Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
