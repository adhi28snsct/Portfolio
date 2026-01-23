// src/components/Contact.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 px-6 md:px-12 bg-gray-50"
    >
      <div className="max-w-xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-bold text-gray-900 mb-4"
        >
          Let’s Connect
        </motion.h2>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-gray-600 mb-10">
          I’m open to freelance work, internships, and full-time roles.  
          Feel free to reach out through email or WhatsApp.
        </p>

        {/* Contact Cards */}
        <div className="space-y-4">
          {/* Email */}
          <motion.a
            href="mailto:adhithyaarul28@gmail.com"
            whileHover={{ scale: 1.02 }}
            className="flex items-center justify-center gap-3 p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <EnvelopeIcon className="w-5 h-5 text-indigo-600" />
            <span className="text-sm md:text-base font-medium text-gray-800">
              adhithyaarul28@gmail.com
            </span>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            className="flex items-center justify-center gap-3 p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <PhoneIcon className="w-5 h-5 text-green-600" />
            <span className="text-sm md:text-base font-medium text-gray-800">
              +91 8072268570
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
