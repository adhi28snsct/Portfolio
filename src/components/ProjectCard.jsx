import React from "react";
import { motion } from "framer-motion";
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";

// Tag color helper
const getTagColor = (tag) => {
  const t = tag.toLowerCase();
  if (t.includes("react")) return "bg-blue-50 text-blue-700 border-blue-200";
  if (t.includes("tailwind")) return "bg-cyan-50 text-cyan-700 border-cyan-200";
  if (t.includes("node") || t.includes("express"))
    return "bg-green-50 text-green-700 border-green-200";
  if (t.includes("mongo"))
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (t.includes("firebase"))
    return "bg-orange-50 text-orange-700 border-orange-200";
  return "bg-gray-50 text-gray-700 border-gray-200";
};

export default function ProjectCard({
  title,
  description,
  demo,
  code,
  image,
  images = [], // ✅ NEW
  tags = [],
  note, // ✅ NEW (for "Private project")
}) {
  // Prefer multiple images if provided
  const previewImages = images.length ? images : image ? [image] : [];

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition-all"
    >
      {/* IMAGE */}
      <div className="h-48 overflow-hidden bg-gray-100 relative">
        {previewImages.length ? (
          <img
            src={previewImages[0]} // show first image as preview
            alt={`${title} preview`}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400 text-sm">
            Image coming soon
          </div>
        )}

        {/* PRIVATE BADGE */}
        {!demo && !code && (
          <span className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
            Private
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-6 flex flex-col h-full">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>

        <p className="mt-3 text-gray-600 text-sm leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* OPTIONAL NOTE */}
        {note && (
          <p className="mt-2 text-xs text-gray-500 italic">
            {note}
          </p>
        )}

        {/* TAGS */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${getTagColor(
                tag
              )}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* ACTIONS */}
        {(demo || code) && (
          <div className="mt-6 flex items-center gap-4">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-800"
              >
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                Live Demo
              </a>
            )}
            {code && (
              <a
                href={code}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                <CodeBracketIcon className="w-4 h-4" />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
