// src/components/Navbar.jsx
import React, { useState } from "react";
// Import Heroicons for better mobile toggle appearance and button icons
import { Bars3Icon, XMarkIcon, CodeBracketIcon, ArrowRightOnRectangleIcon, DocumentArrowDownIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Define common styles for consistency with previous components
  const primaryButtonClasses = "inline-flex items-center space-x-1 px-4 py-2 text-sm font-semibold rounded-lg text-white bg-indigo-600 shadow-sm hover:bg-indigo-700 transition duration-150";
  const secondaryButtonClasses = "inline-flex items-center space-x-1 text-sm border border-gray-300 rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-50 transition duration-150";
  
  // Navigation Links Data
  const navLinks = [
    { href: "#projects", label: "Projects" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
  ];

  // Helper to close menu on link click
  const handleLinkClick = () => setOpen(false);

  return (
    <nav className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-shadow duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LEFT SIDE: Logo and Desktop Links */}
        <div className="flex items-center gap-12">
          
          {/* Logo / Branding */}
          <a href="#home" className="flex items-center text-xl font-extrabold text-gray-900 transition-colors hover:text-indigo-600">
            <CodeBracketIcon className="w-6 h-6 text-indigo-600 mr-2" />
            ADHITHYA A
          </a>
          
          {/* Desktop Links */}
          <div className="hidden md:flex space-x-7 text-sm font-medium text-gray-600">
            {navLinks.map((link) => (
              <a 
                key={link.href}
                href={link.href} 
                className="hover:text-indigo-600 transition-colors relative group py-1"
              >
                {link.label}
                {/* Underline hover effect */}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <a 
            href="/Adhithya%20A%20%20EY%20Resume.pdf"
            target="_blank" 
            rel="noopener noreferrer"
            className={secondaryButtonClasses}
          >
            <DocumentArrowDownIcon className="w-4 h-4" />
            <span>Resume</span>
          </a>
          
          <a href="#contact" className={primaryButtonClasses}>
            <span>Contact</span>
            <ArrowRightOnRectangleIcon className="w-4 h-4 -rotate-90" />
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          aria-expanded={open}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? (
            <XMarkIcon className="w-7 h-7" />
          ) : (
            <Bars3Icon className="w-7 h-7" />
          )}
        </button>
      </div>

      {/* Mobile Menu Panel (Better transition using specific height control) */}
      <div className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-96" : "max-h-0"}`}>
        <div className="px-6 py-4 border-t border-gray-100 bg-white">
          <div className="flex flex-col gap-3 font-medium text-gray-700">
            {navLinks.map((link) => (
              <a 
                key={link.href}
                href={link.href} 
                onClick={handleLinkClick} 
                className="py-2 hover:text-indigo-600 transition-colors border-b border-gray-50/50 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            
            <a 
              href="/Adhithya%20A%20%20EY%20Resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="py-2 hover:text-indigo-600 transition-colors border-b border-gray-50/50"
            >
              Resume
            </a>
            
            <a href="#contact" onClick={handleLinkClick} className={`${primaryButtonClasses} mt-2 justify-center`}>
              <span>Contact Me</span>
              <ArrowRightOnRectangleIcon className="w-4 h-4 -rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}