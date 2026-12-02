import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import {
  ExternalLink,
  Github,
  Play,
  X,
  Sparkles,
  ArrowUpRight,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";

export default function ProjectCard({
  title,
  description,
  demo,
  code,
  image,
  images = [],
  video,
  videos = [],
  tags = [],
  note,
  category,
  index = 0,
  total = 7,
  isActive = false,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("screenshots");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const videoRef = useRef(null);

  const galleryImages = images.length > 0 ? images : image ? [image] : [];
  const galleryVideos = videos.length > 0 ? videos : video ? [video] : [];

  const indexFormatted = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;
  const totalFormatted = total < 10 ? `0${total}` : `${total}`;

  useEffect(() => {
    if (galleryImages.length === 0 && galleryVideos.length > 0) {
      setActiveTab("videos");
    }
  }, [galleryImages.length, galleryVideos.length]);

  return (
    <>
      {/* ─────────────────────────────────────────────
          SLIDING SHOWCASE CARD
          ───────────────────────────────────────────── */}
      <article className="w-full max-w-5xl bg-[#141416]/95 backdrop-blur-2xl border border-white/15 hover:border-[#D4FF00]/40 rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-7 lg:p-8 shadow-2xl transition-all duration-300 select-none">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* ── LEFT: MEDIA PREVIEW (58% width on desktop) ── */}
          <div className="lg:col-span-7 relative w-full aspect-[16/10] sm:aspect-[16/10] rounded-[1.4rem] sm:rounded-[1.8rem] overflow-hidden bg-zinc-950 border border-white/10 group">
            {galleryVideos.length > 0 ? (
              <video
                ref={videoRef}
                src={galleryVideos[0]}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover filter brightness-[0.95] group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
              />
            ) : galleryImages.length > 0 ? (
              <img
                src={galleryImages[0]}
                alt={title}
                className="w-full h-full object-cover filter brightness-[0.95] group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
              />
            ) : (
              <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-white/30 text-xs font-mono">
                NO PREVIEW
              </div>
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* Top Media Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-10">
              <div className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[#D4FF00] font-mono text-xs font-bold tracking-wider">
                {indexFormatted} / {totalFormatted}
              </div>

              <div className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                {category}
              </div>
            </div>

            {/* Bottom Media Bar */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
              <div className="flex items-center gap-1.5">
                {galleryImages.length > 0 && (
                  <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/90">
                    📷 {galleryImages.length} Shots
                  </span>
                )}
                {galleryVideos.length > 0 && (
                  <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#D4FF00]">
                    🎬 Video Demo
                  </span>
                )}
              </div>

              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4FF00] text-black font-sora font-extrabold text-[10px] uppercase tracking-wider shadow-md hover:bg-white transition-colors cursor-pointer"
              >
                <span>Gallery</span>
                <Maximize2 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* ── RIGHT: PROJECT DETAILS (42% width on desktop) ── */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-4">
            <div>
              {/* Note pill if available */}
              {note && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4FF00]/10 border border-[#D4FF00]/25 text-[10px] sm:text-[11px] font-mono font-bold text-[#D4FF00] mb-2.5">
                  <Sparkles className="w-3 h-3 text-[#D4FF00] shrink-0" />
                  <span className="truncate">{note}</span>
                </div>
              )}

              {/* Title */}
              <h3
                onClick={() => setModalOpen(true)}
                className="text-xl sm:text-2xl lg:text-3xl font-sora font-extrabold text-white tracking-tight leading-tight hover:text-[#D4FF00] transition-colors cursor-pointer mb-2"
              >
                {title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed line-clamp-3 sm:line-clamp-4">
                {description}
              </p>
            </div>

            {/* Tech Stack Pills */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-white/10">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] sm:text-[11px] font-mono text-zinc-300 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D4FF00] hover:bg-white text-black font-sora font-extrabold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </a>
                )}
                {code && (
                  <a
                    href={code}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-sora font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}

                <button
                  onClick={() => setModalOpen(true)}
                  className="px-4 py-2.5 rounded-full border border-white/10 hover:border-white/30 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Full View →
                </button>
              </div>
            </div>

          </div>

        </div>
      </article>

      {/* ═══════════════════════════════════════════
          FULL-SCREEN DETAILS & GALLERY MODAL
          ═══════════════════════════════════════════ */}
      {modalOpen && (
        <ModalPortal onClose={() => setModalOpen(false)}>
          <div
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="relative w-full max-w-5xl bg-[#111113] border border-white/15 rounded-[2rem] shadow-2xl flex flex-col max-h-[92vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10 shrink-0 bg-[#161618]">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#D4FF00] text-black flex items-center justify-center font-mono text-xs font-extrabold shrink-0">
                    {indexFormatted}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-mono text-[#D4FF00] uppercase tracking-[0.25em] font-bold block">
                      {category}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-sora font-extrabold text-white truncate">
                      {title}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setModalOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-[#D4FF00] hover:text-black transition-all flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto flex-1 px-6 sm:px-8 py-6 space-y-6">
                {/* Description */}
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
                  {description}
                </p>

                {/* Note badge */}
                {note && (
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4FF00]/10 border border-[#D4FF00]/20 text-xs font-mono text-[#D4FF00]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{note}</span>
                  </div>
                )}

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[11px] font-mono text-zinc-300 uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Media Switcher Tabs */}
                <div className="flex items-center gap-2 pt-2">
                  {galleryImages.length > 0 && (
                    <button
                      onClick={() => setActiveTab("screenshots")}
                      className={`px-5 py-2 text-xs font-sora font-bold rounded-full transition-all cursor-pointer ${
                        activeTab === "screenshots"
                          ? "bg-[#D4FF00] text-black shadow-md"
                          : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                      }`}
                    >
                      Screenshots ({galleryImages.length})
                    </button>
                  )}
                  {galleryVideos.length > 0 && (
                    <button
                      onClick={() => setActiveTab("videos")}
                      className={`px-5 py-2 text-xs font-sora font-bold rounded-full transition-all cursor-pointer ${
                        activeTab === "videos"
                          ? "bg-[#D4FF00] text-black shadow-md"
                          : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                      }`}
                    >
                      Videos ({galleryVideos.length})
                    </button>
                  )}
                </div>

                {/* Screenshots Tab */}
                {activeTab === "screenshots" && galleryImages.length > 0 && (
                  <div className="space-y-4">
                    <div
                      className="relative w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center"
                      style={{ minHeight: "300px", maxHeight: "55vh" }}
                    >
                      <img
                        src={galleryImages[currentImageIndex]}
                        alt={`${title} screenshot ${currentImageIndex + 1}`}
                        className="max-w-full max-h-[55vh] object-contain"
                      />
                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-mono text-white/90">
                        {currentImageIndex + 1} / {galleryImages.length}
                      </div>

                      {galleryImages.length > 1 && (
                        <>
                          <button
                            onClick={() =>
                              setCurrentImageIndex((prev) =>
                                prev === 0 ? galleryImages.length - 1 : prev - 1
                              )
                            }
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#D4FF00] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() =>
                              setCurrentImageIndex((prev) =>
                                (prev + 1) % galleryImages.length
                              )
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-[#D4FF00] hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Thumbnails */}
                    {galleryImages.length > 1 && (
                      <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
                        {galleryImages.map((img, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentImageIndex(i)}
                            className={`w-24 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                              currentImageIndex === i
                                ? "border-[#D4FF00] scale-105 shadow-md shadow-[#D4FF00]/30"
                                : "border-white/10 opacity-50 hover:opacity-100"
                            }`}
                          >
                            <img src={img} alt="" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Videos Tab */}
                {activeTab === "videos" && galleryVideos.length > 0 && (
                  <div className="space-y-4">
                    <div
                      className="relative w-full rounded-2xl overflow-hidden bg-black border border-white/10 flex items-center justify-center"
                      style={{ maxHeight: "55vh" }}
                    >
                      <video
                        key={galleryVideos[currentVideoIndex]}
                        src={galleryVideos[currentVideoIndex]}
                        controls
                        autoPlay
                        className="max-w-full max-h-[55vh] object-contain"
                      />
                    </div>

                    {galleryVideos.length > 1 && (
                      <div className="flex items-center gap-2">
                        {galleryVideos.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentVideoIndex(i)}
                            className={`px-4 py-2 rounded-full text-xs font-sora font-bold border transition-all cursor-pointer ${
                              currentVideoIndex === i
                                ? "bg-[#D4FF00] text-black border-[#D4FF00]"
                                : "bg-white/5 text-zinc-400 border-white/10 hover:text-white"
                            }`}
                          >
                            Demo #{i + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Modal Footer Links */}
              <div className="px-6 sm:px-8 py-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 shrink-0 bg-[#161618]">
                <div className="flex items-center gap-3">
                  {demo && (
                    <a
                      href={demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#D4FF00] hover:bg-white text-black font-sora font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-lg transition-all hover:scale-105"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {code && (
                    <a
                      href={code}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-sora font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>

                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                  {category} • AdaptWeb
                </span>
              </div>
            </div>
          </div>
        </ModalPortal>
      )}
    </>
  );
}

function ModalPortal({ children, onClose }) {
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return ReactDOM.createPortal(children, document.body);
}