// src/components/About.jsx
import React from "react";
import {
  AcademicCapIcon,
  MapPinIcon,
  BriefcaseIcon,
  CodeBracketIcon,
  CheckCircleIcon,
  CloudIcon,
} from "@heroicons/react/24/solid";

export default function About() {
  // Skills & highlights
  const skills = [
    {
      icon: CodeBracketIcon,
      text: "Strong in React, Next.js, and modern UI engineering",
    },
    {
      icon: AcademicCapIcon,
      text: "Experience with Tailwind CSS, Figma, and responsive design",
    },
    {
      icon: CloudIcon,
      text: "Hands-on with Firebase, REST APIs, and cloud deployments",
    },
    {
      icon: CheckCircleIcon,
      text: "Focus on performance, accessibility (a11y), and clean code",
    },
  ];

  // Quick facts
  const quickInfo = [
    {
      label: "Location",
      value: "India",
      icon: MapPinIcon,
      color: "text-blue-500",
    },
    {
      label: "Available For",
      value: "Freelance / Remote / Full-Time",
      icon: BriefcaseIcon,
      color: "text-green-500",
    },
    {
      label: "Specialization",
      value: "Full Stack Web Development",
      icon: CodeBracketIcon,
      color: "text-purple-500",
    },
    {
      label: "Tech Stack",
      value: "React, Next.js, Node.js, MongoDB, Firebase",
      icon: AcademicCapIcon,
      color: "text-red-500",
    },
  ];

  return (
    <section id="about" className="py-20 px-6 md:px-12 bg-gray-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div className="md:col-span-7">
          {/* Accent */}
          <div className="w-12 h-1.5 bg-indigo-600 mb-2 rounded-full"></div>

          <h2 className="text-4xl font-extrabold text-gray-900 mb-6 border-b pb-2">
            About Me
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            I’m a{" "}
            <strong className="text-gray-900">
              Full Stack Web Developer
            </strong>{" "}
            with hands-on experience building and deploying{" "}
            <strong className="text-gray-900">
              production-ready web applications
            </strong>{" "}
            using modern JavaScript frameworks and cloud technologies. I enjoy
            turning real-world problems into scalable, maintainable software
            with clean UI and well-structured backend systems.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            I’ve built and deployed multiple full-stack projects, including a{" "}
            <strong className="text-gray-900">Blog Platform</strong>,{" "}
            <strong className="text-gray-900">
              Excel Analytics Platform
            </strong>
            , and a{" "}
            <strong className="text-gray-900">
              Lead Management System
            </strong>
            . My work includes authentication, REST API development, database
            design, and end-to-end cloud deployment.
          </p>

          <p className="text-md text-gray-600 leading-relaxed">
            I have hands-on experience with{" "}
            <strong className="text-gray-900">Next.js</strong> for building modern,
            scalable web applications and{" "}
            <strong className="text-gray-900">Firebase</strong> for authentication,
            real-time data, and backend services. I focus on writing clean,
            readable code and building fast, user-friendly interfaces.
          </p>

          <ul className="mt-8 space-y-4">
            {skills.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={index} className="flex items-center text-gray-700">
                  <Icon className="w-5 h-5 text-indigo-500 mr-3 flex-shrink-0" />
                  <span className="font-medium">{item.text}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* RIGHT INFO CARD */}
        <div className="md:col-span-5">
          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100 transform hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-3">
              Developer Quick Facts
            </h3>

            <div className="grid grid-cols-1 gap-6">
              {quickInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start p-3 bg-indigo-50/50 rounded-lg border border-indigo-100"
                  >
                    <Icon
                      className={`w-6 h-6 mr-4 flex-shrink-0 ${item.color}`}
                    />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                        {item.label}
                      </p>
                      <p className="text-lg font-bold text-gray-800 leading-tight mt-0.5">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
