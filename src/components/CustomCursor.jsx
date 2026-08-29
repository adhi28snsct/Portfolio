import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable on touch / mobile devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseOver = (e) => {
      const target = e.target.closest("a, button, [data-cursor]");
      if (target) {
        setIsHovered(true);
        const text = target.getAttribute("data-cursor-text");
        setCursorText(text || "");
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-[#FFFF23] rounded-full mix-blend-difference"
        animate={{
          x: position.x - 5,
          y: position.y - 5,
          scale: isHovered ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 50, mass: 0.1 }}
      />

      {/* Outer Follower Circle */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#FFFF23] flex items-center justify-center backdrop-blur-[2px]"
        animate={{
          x: position.x - (isHovered ? 40 : 18),
          y: position.y - (isHovered ? 40 : 18),
          width: isHovered ? 80 : 36,
          height: isHovered ? 80 : 36,
          backgroundColor: isHovered ? "rgba(255, 255, 35, 0.15)" : "rgba(255, 255, 35, 0)",
          borderColor: isHovered ? "rgba(255, 255, 35, 0.8)" : "rgba(255, 255, 35, 0.4)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        {cursorText && (
          <span className="text-[9px] font-sora font-extrabold text-black uppercase tracking-wider text-center px-1">
            {cursorText}
          </span>
        )}
      </motion.div>
    </div>
  );
}
