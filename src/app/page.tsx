"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import CanvasSequence from "@/components/CanvasSequence";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // --- STORY TELLING OPACITY MAPPINGS ---
  
  // 0 - 15%: HERO
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // 15 - 40%: ENGINEERING REVEAL
  const engOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [50, 0, 0, -50]);

  // 40 - 65%: NOISE CANCELLING
  const ncOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const ncY = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [50, 0, 0, -50]);

  // 65 - 85%: SOUND & UPSCALING
  const soundOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const soundY = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [50, 0, 0, -50]);

  // 85 - 100%: REASSEMBLY & CTA
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.9, 1], [50, 0, 0]);

  return (
    <main className="relative bg-[#050505] text-white">
      <Navbar />
      
      {/* Pinned background sequence */}
      <CanvasSequence />

      {/* Scrollytelling track */}
      <div ref={containerRef} className="relative w-full h-[500vh] z-10 pointer-events-none">
        
        {/* HERO */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-end pb-32 px-6">
          <motion.div 
            style={{ opacity: heroOpacity, y: heroY }}
            className="flex flex-col items-center justify-center text-center max-w-3xl pointer-events-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-white drop-shadow-lg">
              Sony WH-1000XM6
            </h1>
            <p className="text-2xl md:text-3xl font-medium tracking-tight text-white/90 mb-4">
              Silence, perfected.
            </p>
            <p className="text-lg text-white/60 font-light">
              Flagship wireless noise cancelling, re-engineered for a world that never stops.
            </p>
          </motion.div>
        </div>

        {/* ENGINEERING REVEAL */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-start justify-center px-8 md:px-24">
          <motion.div 
            style={{ opacity: engOpacity, y: engY }}
            className="max-w-md pointer-events-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 mt-16 text-white drop-shadow-md">
              Precision-engineered for silence.
            </h2>
            <div className="space-y-4">
              <p className="text-lg text-white/60 leading-relaxed font-light">
                Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
              </p>
              <p className="text-lg text-white/60 leading-relaxed font-light">
                Every component is tuned for balance, power, and comfort—hour after hour.
              </p>
            </div>
          </motion.div>
        </div>

        {/* NOISE CANCELLING */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-end justify-center px-8 md:px-24">
          <motion.div 
            style={{ opacity: ncOpacity, y: ncY }}
            className="max-w-md text-right pointer-events-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 mt-16 text-white drop-shadow-md">
              Adaptive noise cancelling, redefined.
            </h2>
            <ul className="space-y-4 flex flex-col items-end">
              <li className="text-lg text-white/60 leading-relaxed font-light flex items-center justify-end gap-3">
                <span className="w-1 h-1 rounded-full bg-[#00D6FF]"></span>
                Multi-microphone array listens in every direction.
              </li>
              <li className="text-lg text-white/60 leading-relaxed font-light flex items-center justify-end gap-3">
                <span className="w-1 h-1 rounded-full bg-[#00D6FF]"></span>
                Real-time noise analysis adapts to your environment.
              </li>
              <li className="text-lg text-white/60 leading-relaxed font-light flex items-center justify-end gap-3">
                <span className="w-1 h-1 rounded-full bg-[#00D6FF]"></span>
                Your music stays pure—planes, trains, and crowds fade away.
              </li>
            </ul>
          </motion.div>
        </div>

        {/* SOUND & UPSCALING */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-start justify-center px-8 md:px-24">
          <motion.div 
            style={{ opacity: soundOpacity, y: soundY }}
            className="max-w-md pointer-events-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 mt-16 text-white drop-shadow-md">
              Immersive, lifelike sound.
            </h2>
            <div className="space-y-4">
              <p className="text-lg text-white/60 leading-relaxed font-light">
                High-performance drivers unlock detail, depth, and texture in every track.
              </p>
              <p className="text-lg text-white/60 leading-relaxed font-light">
                AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
              </p>
            </div>
          </motion.div>
        </div>

        {/* REASSEMBLY & FINAL CTA */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-end pb-32 px-6">
          <motion.div 
            style={{ opacity: ctaOpacity, y: ctaY }}
            className="flex flex-col items-center justify-center text-center max-w-2xl pointer-events-auto bg-[#050505]/40 backdrop-blur-sm p-8 rounded-3xl border border-white/5 shadow-2xl"
          >
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4 text-white p-2">
              Hear everything.
              <br />
              <span className="text-white/40">Feel nothing else.</span>
            </h2>
            <p className="text-xl text-white/60 font-light mb-10">
              WH-1000XM6. Designed for focus, crafted for comfort.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button className="relative group overflow-hidden rounded-full text-base font-medium px-8 py-4 transition-all duration-300 text-white shadow-[0_0_40px_-10px_rgba(0,80,255,0.5)] hover:shadow-[0_0_60px_-10px_rgba(0,214,255,0.6)] bg-[#050505]">
                <span className="relative z-10 flex items-center gap-2 tracking-wide">
                  Experience WH-1000XM6
                </span>
                
                {/* Subtle gradient border */}
                <div className="absolute inset-0 z-0 p-[2px] bg-gradient-to-r from-[#0050FF] to-[#00D6FF] rounded-full [mask-composite:exclude] mask-image-gradient"></div>
                {/* Hover glow */}
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0050FF]/30 to-[#00D6FF]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
              </button>
              
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300 underline underline-offset-8 decoration-white/20 hover:decoration-white/60 tracking-wider text-sm">
                See full specs
              </a>
            </div>
            
            <p className="text-xs text-white/40 mt-8 tracking-widest uppercase">
              Engineered for airports, offices, and everything in between.
            </p>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
