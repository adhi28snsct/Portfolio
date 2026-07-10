import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  X,
  Layers,
  Eye,
} from "lucide-react";

/* ---------------- TAG COLOR HELPER ---------------- */
const getTagColor = (tag) => {
  const t = tag.toLowerCase();

  if (t.includes("react"))
    return "bg-blue-50 text-blue-600 border-blue-100";

  if (t.includes("tailwind"))
    return "bg-sky-50 text-sky-600 border-sky-100";

  if (t.includes("node") || t.includes("express"))
    return "bg-emerald-50 text-emerald-600 border-emerald-100";

  if (t.includes("mongo"))
    return "bg-green-50 text-green-600 border-green-100";

  if (t.includes("firebase"))
    return "bg-orange-50 text-orange-600 border-orange-100";

  return "bg-zinc-50 text-zinc-600 border-zinc-100";
};

export default function ProjectCard({
  title,
  description,
  demo,
  code,
  image,
  images = [],
  video,
  tags = [],
  note,
}) {
  const [open, setOpen] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  const previewImages =
    images.length > 0 ? images : image ? [image] : [];

  /* ---------------- MODAL UX ---------------- */
  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onEsc);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  return (
    <>
      {/* ================= PROJECT CARD ================= */}
      <motion.article
        whileHover={{ y: -6 }}
        className="group flex flex-col h-full bg-white rounded-[1.5rem] overflow-hidden border border-zinc-200/60 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] transition-all duration-500"
      >
        {/* IMAGE */}
        <div
          className="h-56 overflow-hidden bg-zinc-100 relative cursor-pointer group/img"
          onClick={() => {
            if (previewImages.length) {
              setActiveImg(0);
              setOpen(true);
            }
          }}
        >
          {previewImages.length ? (
            <img
              src={previewImages[0]}
              alt={`${title} preview`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="h-full flex items-center justify-center text-zinc-400 font-mono text-xs uppercase tracking-widest">
              No Preview Available
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-tight text-zinc-900 shadow-xl translate-y-2 group-hover/img:translate-y-0 transition-transform">
              <Eye className="w-3 h-3" />
              View Details
            </div>
          </div>

          {!demo && !code && (
            <div className="absolute top-4 left-4 bg-zinc-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/10">
              Private
            </div>
          )}
        </div>

        {/* CONTENT */}
        <div className="p-7 flex flex-col flex-grow">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="text-xl font-bold text-zinc-900 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
              {title}
            </h3>

            <Layers className="w-4 h-4 text-zinc-300 shrink-0" />
          </div>

          {/* DESCRIPTION */}
          <p className="text-zinc-500 text-sm leading-relaxed line-clamp-3">
            {description}
          </p>

          {/* NOTE */}
          {note && (
            <p className="mt-4 text-[10px] text-zinc-400 font-mono uppercase tracking-widest border-l-2 border-indigo-100 pl-3">
              {note}
            </p>
          )}

          {/* TAGS */}
          <div className="mt-auto pt-6 flex flex-wrap gap-2">
            {tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${getTagColor(
                  tag
                )}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* ACTIONS */}
          {(demo || code) && (
            <div className="mt-6 pt-6 border-t border-zinc-50 flex items-center gap-6">
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-zinc-900 hover:text-indigo-600 transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              )}

              {code && (
                <a
                  href={code}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Source Code
                </a>
              )}
            </div>
          )}
        </div>
      </motion.article>

      {/* ================= MODAL ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-zinc-950/90 backdrop-blur-sm z-[100] flex items-center justify-center p-6 md:p-12 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] max-w-5xl w-full relative shadow-2xl overflow-hidden"
            >
              {/* CLOSE */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-zinc-900 hover:bg-zinc-900 hover:text-white transition-all shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* MAIN IMAGE */}
              {previewImages.length > 0 && (
                <div className="p-6">
                  <img
                    src={previewImages[activeImg]}
                    alt="project preview"
                    className="w-full max-h-[60vh] object-contain rounded-2xl bg-zinc-50"
                  />
                </div>
              )}

              {/* THUMBNAILS */}
              {previewImages.length > 1 && (
                <div className="px-8 flex gap-3 overflow-x-auto no-scrollbar">
                  {previewImages.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`thumbnail-${i}`}
                      onClick={() => setActiveImg(i)}
                      className={`h-16 w-24 object-cover rounded-xl cursor-pointer border-2 transition-all ${
                        activeImg === i
                          ? "border-indigo-500 scale-105 shadow-md"
                          : "border-zinc-100 grayscale hover:grayscale-0"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* VIDEO */}
              {video && (
                <div className="px-8 pt-8">
                  <video
                    controls
                    className="w-full rounded-2xl bg-black shadow-sm"
                  >
                    <source
                      src={video}
                      type="video/mp4"
                    />

                    Your browser does not support the video
                    tag.
                  </video>
                </div>
              )}

              {/* DETAILS */}
              <div className="px-8 py-8 border-t border-zinc-100 mt-8">
                <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-900 mb-4">
                  About this project
                </h4>

                <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                  {description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${getTagColor(
                        tag
                      )}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}