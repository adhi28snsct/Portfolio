import React from "react";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Excel Analytics Platform",
    description:
      "A full-stack analytics platform that allows users to upload Excel files, visualize data, generate charts, and export insights as PDFs. Includes authentication, history tracking, and cloud deployment.",
    demo: "https://excel-analytics-platform-react.onrender.com",
    code: "https://github.com/adhi28snsct/Excel-Analytics-platform",
    image: "/Excel-analytics.png",
    tags: ["React", "Node.js", "MongoDB", "Chart.js", "Express"],
  },
  {
    title: "Blog Platform",
    description:
      "A modern blog platform with user authentication, role-based access, post creation, comments, and admin moderation. Deployed using Render with MongoDB Atlas.",
    demo: "https://blog-platform-frontend-v7r5.onrender.com",
    code: "https://github.com/adhi28snsct/blog-platform",
    image: "/Blog-platform.png",
    tags: ["React", "Node.js", "MongoDB", "JWT", "Express"],
  },

  {
    title: "Lead Management system",
    description:
      "A role-based lead management system with invite-only Google authentication, admin-controlled teams, secure Firestore rules, automated email notifications, and internal dashboards for sales operations.",
    demo: null, // intentionally disabled
    code: null, // intentionally disabled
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
    note: "Screenshots only – internal system",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12 bg-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-extrabold mb-10 text-gray-900">
          Projects
        </h2>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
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
