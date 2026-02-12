'use client';
import { FaInstagram } from "react-icons/fa";
import React from 'react';
import Image from 'next/image';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-black/40 backdrop-blur-md border-b border-white/10">

      <div className="max-w-7xl mx-auto px-2 py-1.8 flex justify-between items-center">

        {/* Logo (Clickable → Scroll to Top) */}
        <div
          className="cursor-pointer flex items-center"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
        >
          <Image
            src="/logo.png"
            alt="ArcMagna Logo"
            width={150}
            height={150}

          />
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-10 text-m font-medium text-gray-300">
          <li>
            <a href="#vision" className="hover:text-blue-400 transition-colors">
              Our Vision
            </a>
          </li>
          <li>
            <a href="#future" className="hover:text-blue-400 transition-colors">
              Future With Us
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-blue-400 transition-colors">
              Our Projects
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-400 transition-colors">
              About Us
            </a>
          </li>
          {/* Instagram Link */}
<a
  href="https://www.instagram.com/arcmagna?igsh=OHN6dW0zNW5scmw0"
  target="_blank"
  rel="noopener noreferrer"
  className="ml-6 text-gray-300 hover:text-pink-500 transition-colors"
>
  <FaInstagram size={20} />
</a>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
