"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Fade in nav background and text slightly after 50px scrolled over
  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.75)"]
  );
  
  const navBackdropBlur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );

  const navOpacity = useTransform(
    scrollY,
    [0, 20],
    [0, 1]
  );

  return (
    <motion.header
      style={{
        backgroundColor: navBackground,
        backdropFilter: navBackdropBlur,
        WebkitBackdropFilter: navBackdropBlur,
        opacity: isMounted ? navOpacity : 0,
      }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-14 border-b border-white/5 transition-all duration-300"
    >
      {/* Brand logo */}
      <div className="flex-1 w-full flex items-center justify-start">
        <span className="text-white/90 font-medium text-lg tracking-tight">
          WH-1000XM6
        </span>
      </div>

      {/* Nav links */}
      <nav className="flex-1 hidden md:flex items-center justify-center gap-8">
        {["Overview", "Technology", "Noise Cancelling", "Specs", "Buy"].map(
          (item) => (
            <Link
              key={item}
              href="#"
              className="text-white/60 hover:text-white/90 text-sm tracking-wide transition-colors duration-200"
            >
              {item}
            </Link>
          )
        )}
      </nav>

      {/* CTA Button */}
      <div className="flex-1 flex items-center justify-end">
        <button className="relative group overflow-hidden rounded-full text-sm font-medium px-5 py-1.5 transition-all duration-300 text-white shadow-md bg-[#111]">
          <span className="relative z-10 flex items-center gap-2">Experience</span>
          
          {/* Subtle gradient border trick using pseudo element */}
          <div className="absolute inset-0 z-0 p-[1px] bg-gradient-to-r from-[#0050FF] to-[#00D6FF] rounded-full [mask-composite:exclude] mask-image-gradient"></div>
          {/* Hover glow */}
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0050FF]/20 to-[#00D6FF]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
        </button>
      </div>
    </motion.header>
  );
}
