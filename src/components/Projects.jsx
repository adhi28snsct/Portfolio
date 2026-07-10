import React from "react";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

const projects = [

  {
  title: "AdaptWeb — Digital Product Studio",

  description:
    "Founded and developed AdaptWeb, a premium digital product studio specializing in high-performance websites, SaaS platforms, AI-powered solutions, and business systems. Built with a strong focus on modern UI/UX, SEO, accessibility, performance, and scalable architecture.",

  demo: "https://www.adaptweb.in",

  code: null,

  images: [
    "/Adaptweb home page.png",
    "/Adaptweb solutions.png",
    "/Adaptweb works.png",
    "/Adaptweb works2.png",
  ],

  video: "/Adaptweb.mp4",

  tags: [
    "Next.js",
    "React",
    "Tailwind",
    "Firebase",
    "SEO",
    "UI/UX",
    "ImageKit",
    "Vercel",
  ],

  note: "Founder • Full Stack Developer • Production Website",
},
  {
    title: "Salon Management & Booking SaaS",

    description:
      "A SaaS-based salon booking platform that helps businesses manage appointments, services, and customers efficiently. Features a public booking interface, admin dashboard, and automated notifications to reduce missed appointments and improve operations.",

    demo:
      "https://salon-system--saloon-management-a5bd6.us-central1.hosted.app",

    images: [
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_.png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_ (1).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments (1).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments (3).png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_appointments.png",
      "/salon-system--saloon-management-a5bd6.us-central1.hosted.app_saloon_b15-adhithya-a-jefs.png"
    ],

    video:
      "https://ik.imagekit.io/adhithya/SaloonManagement%20/Screen%20Recording%202026-05-06%20201333.mp4?updatedAt=1778142227018",

    tags: [
      "Next.js",
      "Firebase",
      "Firestore",
      "Tailwind",
      "SaaS",
    ],
  },

  {
    title: "Enterprise Lead Management System",

    description:
      "A secure CRM platform built for showroom sales teams with RBAC, Google authentication, dynamic lead forms, and automated lead capture workflows using Google Forms integration.",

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
      "CRM",
    ],

    note: "Screenshots only – internal enterprise CRM system",
  },

  {
    title: "Blog & Content Management Platform",

    description:
      "A modern content platform with authentication, role-based access, post creation, comments, and admin moderation designed for scalable publishing workflows.",

    demo: "https://blog-platform-frontend-v7r5.onrender.com",

    code:
      "https://github.com/adhi28snsct/blog-platform",

    image: "/Blog-platform.png",

    tags: [
      "React",
      "Node.js",
      "MongoDB",
      "JWT",
      "Express",
    ],
  },

  {
    title: "Excel Analytics & Reporting Platform",

    description:
      "A full-stack analytics platform for uploading Excel files, generating interactive charts, and exporting insights through downloadable reports.",

    demo:
      "https://excel-analytics-platform-react.onrender.com",

    code:
      "https://github.com/adhi28snsct/Excel-Analytics-platform",

    image: "/Excel-analytics.png",

    tags: [
      "React",
      "Node.js",
      "MongoDB",
      "Chart.js",
      "Express",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-12 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="mx-auto max-w-6xl">
        {/* SECTION HEADER */}
        <div className="mb-14 max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold tracking-tight text-gray-900"
          >
            Selected Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg leading-relaxed text-gray-600"
          >
            A collection of scalable SaaS products and
            real-world applications focused on automation,
            business workflows, and user experience.
          </motion.p>
        </div>

        {/* PROJECT GRID */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.45 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}