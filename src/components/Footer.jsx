// src/components/Footer.jsx
import React from "react";
// Assuming you have access to heroicons or similar (install if needed: npm install @heroicons/react)
import { CodeBracketIcon } from '@heroicons/react/24/solid';
import { EnvelopeIcon } from '@heroicons/react/24/outline'; // Example for a contact icon
// For social icons, let's use Simple Icons or similar common components
// Note: You might need to install 'react-icons' or similar library for these specific icons.
// For this example, I'll use common Heroicons or placeholder structures.
// Let's assume you've installed 'react-icons' and imported like this:
// import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'; 

// Using simple structure since external libraries are not guaranteed to be installed
const SocialIconLink = ({ href, label, Icon }) => (
  <a
    href={href}
    aria-label={label}
    className="text-gray-400 hover:text-indigo-400 transition-colors duration-200"
    target="_blank"
    rel="noopener noreferrer"
  >
    {/* Replace with actual icons (FaGithub, etc.) if using react-icons */}
    <Icon className="w-6 h-6" /> 
  </a>
);

// Placeholder Icons (Replace with actual social media icons like FaGithub, FaLinkedin, etc.)
const PlaceholderGithub = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path fill="currentColor" d="M165.9 397.4c-2.7 8.3-4.5 13.9-9 13.9-6.3 0-10.7-5.5-10.7-14.9 0-11.4 5.8-23.7 13.6-35.1 7.8-11.5 17.5-23.2 27-36 9.5-12.8 17.4-23.9 23.7-33.3 6.3-9.4 9.5-16.7 9.5-22 0-8.9-3.2-14.8-9.5-17.6-6.3-2.8-16.3-4.2-30-4.2-13.7 0-23.7 1.4-30 4.2-6.3 2.8-9.5 8.7-9.5 17.6 0 5.3 3.2 12.6 9.5 22 6.3 9.4 14.2 20.5 23.7 33.3 9.5 12.8 19.2 24.5 27 36s13.6 23.7 13.6 35.1c0 9.4-4.4 14.9-10.7 14.9zM248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm0 448c-110.5 0-200-89.5-200-200S137.5 56 248 56s200 89.5 200 200-89.5 200-200 200z"/></svg>;
const PlaceholderLinkedin = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="currentColor" d="M416 32H32C14.3 32 0 46.3 0 64v384c0 17.7 14.3 32 32 32h384c17.7 0 32-14.3 32-32V64c0-17.7-14.3-32-32-32zM153.8 409.8H79.6V208.7h74.2v201.1zm-37.1-236.4c-25.8 0-46.8-21-46.8-46.8s21-46.8 46.8-46.8 46.8 21 46.8 46.8-21 46.8-46.8 46.8zm272.2 236.4h-74.2V305.9c0-24.8-.4-56.7-34.6-56.7-34.7 0-40.1 27.2-40.1 55V409.8h-74.2V208.7h71.3V240c9.9-20.9 35.7-41.4 71.3-41.4 76.5 0 90.7 50.1 90.7 115.1v96.1z"/></svg>;
const PlaceholderInstagram = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path fill="currentColor" d="M224.1 140.4c-35.3 0-64 28.7-64 64s28.7 64 64 64 64-28.7 64-64-28.7-64-64-64zm0 98.1c-18.8 0-34.1-15.3-34.1-34.1s15.3-34.1 34.1-34.1 34.1 15.3 34.1 34.1-15.3 34.1-34.1 34.1zM224 32c-68.8 0-77.9.3-105.1 1.5-27.1 1.2-41 5.9-55.1 11.2s-25.9 12-36.8 22.9c-10.9 10.9-18.7 21.6-23 36.8-5.3 14.1-9.9 28-11.2 55.1-1.2 27.2-1.5 36.3-1.5 105.1s.3 77.9 1.5 105.1c1.2 27.1 5.9 41 11.2 55.1 5.3 14.1 12 25.9 22.9 36.8 10.9 10.9 21.6 18.7 36.8 23 14.1 5.3 28 9.9 55.1 11.2 27.2 1.2 36.3 1.5 105.1 1.5s77.9-.3 105.1-1.5c27.1-1.2 41-5.9 55.1-11.2 14.1-5.3 25.9-12 36.8-22.9 10.9-10.9 18.7-21.6 23-36.8 5.3-14.1 9.9-28 11.2-55.1 1.2-27.2 1.5-36.3 1.5-105.1s-.3-77.9-1.5-105.1c-1.2-27.1-5.9-41-11.2-55.1-5.3-14.1-12-25.9-22.9-36.8-10.9-10.9-21.6-18.7-36.8-23-14.1-5.3-28-9.9-55.1-11.2-27.2-1.2-36.3-1.5-105.1-1.5zm105.1 409c-26.6 0-30.8.1-105.1.1s-78.5-.1-105.1-.1c-25.9-.1-39.7-4.7-50.5-8.7-10.8-4-19.5-9.1-27.7-17.3-8.2-8.2-13.3-16.9-17.3-27.7-4-10.8-8.7-24.6-8.7-50.5-.1-26.6-.1-30.8-.1-105.1s.1-78.5.1-105.1c.1-25.9 4.7-39.7 8.7-50.5 4-10.8 9.1-19.5 17.3-27.7 8.2-8.2 16.9-13.3 27.7-17.3 10.8-4 24.6-8.7 50.5-8.7 26.6 0 30.8-.1 105.1-.1s78.5.1 105.1.1c25.9.1 39.7 4.7 50.5 8.7 10.8 4 19.5 9.1 27.7 17.3 8.2 8.2 13.3 16.9 17.3 27.7 4 10.8 8.7 24.6 8.7 50.5.1 26.6.1 30.8.1 105.1s-.1 78.5-.1 105.1c-.1 25.9-4.7 39.7-8.7 50.5-4 10.8-9.1 19.5-17.3 27.7-8.2 8.2-16.9 13.3-27.7 17.3-10.8 4-24.6 8.7-50.5 8.7z"/></svg>;


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 md:px-12 bg-gray-900 text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* TOP SECTION: Logo/Name and Contact */}
        <div className="flex flex-col md:flex-row justify-between items-center pb-8 border-b border-gray-800 mb-8 gap-6">
            
          {/* Logo/Branding */}
          <div className="flex items-center text-2xl font-bold text-white">
            <CodeBracketIcon className="w-6 h-6 text-indigo-500 mr-2" />
            ADHITHYA A
          </div>
          
          {/* Quick Contact Link */}
          <a 
            href="#contact" 
            className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors group"
          >
            <EnvelopeIcon className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
            <span className="font-semibold border-b border-indigo-400 group-hover:border-indigo-300">
              adhithyaarul28@gmail.com
            </span>
          </a>
        </div>
        
        {/* BOTTOM SECTION: Copyright and Socials */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6">

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © {currentYear} ADHITHYA A. A Website that makes Your best of sight
          </p>

          {/* Social Links (using Icons) */}
          <div className="flex space-x-6">
            {/* Replace Placeholder icons with actual imports from react-icons */}
            <SocialIconLink href="https://github.com/adhi28snsct" label="GitHub Profile" Icon={PlaceholderGithub} />
            <SocialIconLink href="https://www.linkedin.com/in/adhithya-a-8a839425b/" label="LinkedIn Profile" Icon={PlaceholderLinkedin} />
            <SocialIconLink href="https://www.instagram.com/the_sparkler._xx/?next=%2F" label="Instagram Profile" Icon={PlaceholderInstagram} />
           
          </div>
        </div>
      </div>
    </footer>
  );
}