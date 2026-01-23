// src/components/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  DocumentArrowDownIcon,
} from "@heroicons/react/24/solid";

export default function Hero() {
  const primaryButtonClasses =
    "inline-flex items-center space-x-2 px-7 py-3 text-base font-semibold rounded-xl text-white bg-indigo-600 shadow-md shadow-indigo-300 hover:bg-indigo-700 transition duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-indigo-300";

  const secondaryButtonClasses =
    "inline-flex items-center space-x-2 px-7 py-3 text-base font-medium rounded-xl border border-gray-300 text-gray-700 hover:bg-indigo-50 hover:border-indigo-400 hover:text-indigo-600 transition duration-300";

  return (
    <header
      id="home"
      className="min-h-[80vh] flex items-center bg-white px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-50/50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-center w-full relative z-10">
        {/* LEFT CONTENT */}
        <div className="md:col-span-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm md:text-base font-medium text-indigo-600 uppercase tracking-widest mb-2"
          >
            Web Developer
          </motion.p>

          <motion.h1
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900"
          >
            Hi, I’m{" "}
            <span className="text-indigo-600">Adhithya A</span>
          </motion.h1>

          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 text-base md:text-lg text-gray-600 max-w-xl leading-relaxed"
          >
            A passionate{" "}
            <strong className="text-indigo-700">Web Developer</strong> skilled in{" "}
            <strong className="text-indigo-700">MERN stack</strong>,{" "}
            <strong className="text-indigo-700">Next.js</strong>, and{" "}
            <strong className="text-indigo-700">Firebase</strong>. I build fast,
            scalable, and user-friendly web applications and enjoy working on
            real-world ideas and products.
            <span className="block mt-2 text-gray-700 font-medium">
              Let’s connect and build something great together.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <a href="#projects" className={primaryButtonClasses}>
              View My Projects
              <ArrowRightIcon className="w-4 h-4" />
            </a>

            <a
              href="/Adhithya%20A%20Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButtonClasses}
            >
              Download Resume
              <DocumentArrowDownIcon className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="md:col-span-5 hidden md:block"
        >
          <div className="w-full aspect-square bg-indigo-50/70 border border-indigo-100 rounded-3xl shadow-xl flex items-center justify-center p-5">
            <img
              src="/photo.jpg"
              alt="Adhithya A - Web Developer"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </motion.div>
      </div>
    </header>
  );
}
