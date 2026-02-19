// src/components/Footer.jsx
import React from "react"
import { CodeBracketIcon, EnvelopeIcon } from "@heroicons/react/24/outline"

// Social Icon Component
const SocialIconLink = ({ href, label, children }) => (
  <a
    href={href}
    aria-label={label}
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-400 hover:text-indigo-400 transition-colors duration-200"
  >
    {children}
  </a>
)

// Simple SVG Icons (no external dependency)
const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.5 0 12.3c0 5.42 3.44 10.01 8.21 11.64.6.12.82-.27.82-.6 0-.3-.01-1.08-.02-2.13-3.34.75-4.04-1.67-4.04-1.67-.55-1.45-1.34-1.84-1.34-1.84-1.09-.77.08-.76.08-.76 1.2.09 1.84 1.27 1.84 1.27 1.07 1.88 2.8 1.34 3.48 1.02.11-.8.42-1.34.76-1.65-2.66-.31-5.47-1.36-5.47-6.05 0-1.34.46-2.44 1.22-3.3-.12-.31-.53-1.56.12-3.25 0 0 1-.33 3.3 1.26a11.2 11.2 0 013.01-.42c1.02 0 2.05.14 3.01.42 2.3-1.59 3.3-1.26 3.3-1.26.65 1.69.24 2.94.12 3.25.76.86 1.22 1.96 1.22 3.3 0 4.7-2.82 5.73-5.5 6.04.43.38.81 1.13.81 2.28 0 1.65-.01 2.98-.01 3.38 0 .33.21.73.83.6C20.56 22.31 24 17.72 24 12.3 24 5.5 18.63 0 12 0z" />
  </svg>
)

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.55v-5.4c0-1.29-.02-2.96-1.8-2.96-1.8 0-2.08 1.41-2.08 2.87v5.49H9.47V9h3.41v1.56h.05c.48-.9 1.65-1.85 3.39-1.85 3.62 0 4.29 2.38 4.29 5.47v6.27zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .78 0 1.75v20.5C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.21 0 22.23 0z" />
  </svg>
)

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 md:px-12 bg-gray-900 text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-800">
          {/* Branding */}
          <div className="flex items-center text-xl font-bold text-white">
            Adhithya A
          </div>

          {/* Quick Contact */}
          <a
            href="#contact"
            className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <EnvelopeIcon className="w-5 h-5" />
            <span className="text-sm font-semibold">
              adhithyaarul28@gmail.com
            </span>
          </a>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-sm text-gray-500 text-center md:text-left">
            © {year} Adhithya A · Open to freelance projects, internships, and
            full-time opportunities
          </p>

          {/* Socials */}
          <div className="flex gap-6">
            <SocialIconLink
              href="https://github.com/adhi28snsct"
              label="GitHub"
            >
              <GithubIcon className="w-6 h-6" />
            </SocialIconLink>

            <SocialIconLink
              href="https://www.linkedin.com/in/adhithya-a-8a839425b/"
              label="LinkedIn"
            >
              <LinkedinIcon className="w-6 h-6" />
            </SocialIconLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
