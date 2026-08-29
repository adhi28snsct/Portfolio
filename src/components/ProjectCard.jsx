import React, { useState, useRef } from "react";
import ReactDOM from "react-dom";
import { 
  ExternalLink, 
  Github, 
  Play, 
  X, 
  Sparkles, 
  ArrowUpRight,
  Maximize2,
  ChevronRight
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
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("screenshots");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const galleryImages = images.length > 0 ? images : image ? [image] : [];
  const galleryVideos = videos.length > 0 ? videos : video ? [video] : [];

  const indexFormatted = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

  return (
    <>
      {/* HEYNESH-STYLE WORK CARD */}
      <article
        onClick={() => setModalOpen(true)}
        className="group relative w-[320px] sm:w-[420px] md:w-[460px] lg:w-[500px] h-[440px] sm:h-[540px] lg:h-[600px] rounded-[2.5rem] bg-[#141416] border border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden cursor-pointer shrink-0 flex flex-col justify-between select-none shadow-2xl"
      >
        {/* BACKGROUND MEDIA — Inset padded container */}
        <div className="absolute inset-3 sm:inset-4 bottom-[140px] sm:bottom-[160px] z-0 rounded-[2rem] overflow-hidden bg-zinc-900">
          {galleryVideos.length > 0 ? (
            <video
              src={galleryVideos[0]}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover filter brightness-[0.9] group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
            />
          ) : galleryImages.length > 0 ? (
            <img
              src={galleryImages[0]}
              alt={title}
              className="w-full h-full object-cover filter brightness-[0.9] group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800" />
          )}

          {/* Subtle bottom gradient for blending */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141416]/60 via-transparent to-transparent" />
        </div>

        {/* 1. TOP OVERLAY BAR — sits on top of inset media */}
        <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 z-10 p-4 sm:p-5 flex items-center justify-between gap-3">
          {/* Index Number Badge */}
          <div className="w-9 h-9 rounded-full border border-white/25 bg-black/50 backdrop-blur-md flex items-center justify-center font-mono text-[11px] font-bold text-white shadow-lg">
            {indexFormatted}
          </div>

          {/* Tech Tag Pills */}
          <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full border border-white/20 bg-black/50 backdrop-blur-md text-[9px] font-mono text-white/90 uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 2. BOTTOM INFO BAR — below the media area */}
        <div className="relative z-10 px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-end justify-between gap-4 w-full mt-auto">
          {/* Title & Description */}
          <div className="flex-1 min-w-0">
            <div className="text-[9px] font-mono text-[#D4FF00] uppercase tracking-[0.2em] mb-1 font-bold">
              {category}
            </div>
            <h3 className="text-lg sm:text-xl font-sora font-extrabold text-white tracking-tight leading-tight mb-1.5 group-hover:text-[#D4FF00] transition-colors truncate">
              {title}
            </h3>
            <p className="text-[11px] sm:text-xs text-white/55 font-normal leading-relaxed line-clamp-2">
              {description}
            </p>
          </div>

          {/* Neon Circle Arrow Button */}
          <div className="w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#D4FF00] group-hover:border-[#D4FF00] group-hover:text-black group-hover:scale-110 shadow-xl">
            <ArrowUpRight className="w-4.5 h-4.5 stroke-[2.5]" />
          </div>
        </div>
      </article>

      {/* ═══════════════════════════════════════════
          FULL-SCREEN BROADER VIEW MODAL
          ═══════════════════════════════════════════ */}
      {modalOpen && (
        <ModalPortal onClose={() => setModalOpen(false)}>
          <div
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="relative w-full max-w-6xl bg-[#111113] border border-white/10 rounded-[2rem] shadow-2xl flex flex-col max-h-[92vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* ── MODAL HEADER ── */}
              <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#D4FF00] text-black flex items-center justify-center font-mono text-xs font-extrabold shrink-0">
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
                  className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-[#D4FF00] hover:text-black transition-all flex items-center justify-center shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* ── SCROLLABLE CONTENT ── */}
              <div className="overflow-y-auto flex-1 px-6 sm:px-8 py-6">

                {/* Description */}
                <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-6 max-w-3xl">
                  {description}
                </p>

                {/* Note badge */}
                {note && (
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4FF00]/10 border border-[#D4FF00]/20 text-[11px] font-mono text-[#D4FF00] mb-6">
                    <Sparkles className="w-3 h-3" />
                    {note}
                  </div>
                )}

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono text-white/70 uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* ── MEDIA TABS ── */}
                <div className="flex items-center gap-2 mb-5">
                  {galleryImages.length > 0 && (
                    <button
                      onClick={() => setActiveTab("screenshots")}
                      className={`px-5 py-2.5 text-xs font-sora font-bold rounded-full transition-all ${
                        activeTab === "screenshots"
                          ? "bg-[#D4FF00] text-black"
                          : "bg-white/5 text-white/50 hover:text-white border border-white/10"
                      }`}
                    >
                      Screenshots ({galleryImages.length})
                    </button>
                  )}
                  {galleryVideos.length > 0 && (
                    <button
                      onClick={() => setActiveTab("videos")}
                      className={`px-5 py-2.5 text-xs font-sora font-bold rounded-full transition-all ${
                        activeTab === "videos"
                          ? "bg-[#D4FF00] text-black"
                          : "bg-white/5 text-white/50 hover:text-white border border-white/10"
                      }`}
                    >
                      Videos ({galleryVideos.length})
                    </button>
                  )}
                </div>

                {/* ── SCREENSHOTS TAB ── */}
                {activeTab === "screenshots" && galleryImages.length > 0 && (
                  <div className="flex flex-col gap-4">
                    {/* Main Image — auto-sizes to media */}
                    <div className="relative w-full rounded-2xl overflow-hidden bg-black/50 border border-white/10 flex items-center justify-center" style={{ maxHeight: "60vh" }}>
                      <img
                        src={galleryImages[currentImageIndex]}
                        alt={`${title} screenshot ${currentImageIndex + 1}`}
                        className="max-w-full max-h-[60vh] object-contain"
                      />
                      {/* Image counter */}
                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-white/80">
                        {currentImageIndex + 1} / {galleryImages.length}
                      </div>
                    </div>

                    {/* Thumbnails */}
                    {galleryImages.length > 1 && (
                      <div className="flex items-center gap-2 overflow-x-auto pb-1">
                        {galleryImages.map((img, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentImageIndex(i)}
                            className={`w-24 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                              currentImageIndex === i
                                ? "border-[#D4FF00] scale-105 shadow-lg shadow-[#D4FF00]/20"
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

                {/* ── VIDEOS TAB ── */}
                {activeTab === "videos" && galleryVideos.length > 0 && (
                  <div className="flex flex-col gap-4">
                    <div className="relative w-full rounded-2xl overflow-hidden bg-black border border-white/10 flex items-center justify-center" style={{ maxHeight: "60vh" }}>
                      <video
                        key={galleryVideos[currentVideoIndex]}
                        src={galleryVideos[currentVideoIndex]}
                        controls
                        autoPlay
                        className="max-w-full max-h-[60vh] object-contain"
                      />
                    </div>

                    {galleryVideos.length > 1 && (
                      <div className="flex items-center gap-2">
                        {galleryVideos.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentVideoIndex(i)}
                            className={`px-4 py-2 rounded-full text-xs font-sora font-bold border transition-all ${
                              currentVideoIndex === i
                                ? "bg-[#D4FF00] text-black border-[#D4FF00]"
                                : "bg-white/5 text-white/50 border-white/10 hover:text-white"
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

              {/* ── MODAL FOOTER ── */}
              <div className="px-6 sm:px-8 py-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 shrink-0 bg-[#0c0c0e]">
                <div className="flex items-center gap-3">
                  {demo && (
                    <a
                      href={demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#D4FF00] hover:bg-[#c2ed00] text-black font-sora font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-lg transition-all hover:scale-105"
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
                      className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-sora font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>

                <span className="text-[10px] font-mono text-white/35 uppercase tracking-wider">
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

/* ─────────────────────────────────────────────
   MODAL PORTAL — renders at document.body,
   locks scroll, supports ESC key
   ───────────────────────────────────────────── */
function ModalPortal({ children, onClose }) {
  const portalRef = useRef(null);

  React.useEffect(() => {
    // Lock body scroll
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // ESC key handler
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