"use client";

import { useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Total number of extracted frames
const MAX_FRAMES = 240;

// Helper to get image path (e.g., ezgif-frame-001.png)
const getFramePath = (index: number) => {
  const paddedIndex = index.toString().padStart(3, "0");
  return `/sequence/ezgif-frame-${paddedIndex}.png`;
};

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll(); // tracks 0 to 1 over the document
  
  // Apply a spring to smooth out scroll wheel jumps
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 50,
    stiffness: 400,
    mass: 1
  });
  
  const frameIndex = useTransform(smoothProgress, [0, 1], [1, MAX_FRAMES]);
  
  // Ref to hold the loaded Image objects for fast drawing
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);

  const [imagesLoaded, setImagesLoaded] = useState(0);
  const isAllLoaded = imagesLoaded >= MAX_FRAMES;

  // Preload images on mount
  useEffect(() => {
    imagesRef.current = new Array(MAX_FRAMES + 1).fill(null);
    let loadedCount = 0;

    for (let i = 1; i <= MAX_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
        imagesRef.current[i] = img;
        
        // Draw first frame if it's the very first one loaded
        if (i === 1) requestAnimationFrame(() => drawImage(1));
      };
    }
  }, []);

  const drawImage = (index: number) => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img) return;

    const canvas = canvasRef.current;
    
    // Clear whole canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate aspect ratio specifically for centering
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image, fit to height
      drawHeight = canvas.height;
      drawWidth = img.width * (drawHeight / img.height);
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    } else {
      // Canvas is taller than image, fit to width
      drawWidth = canvas.width;
      drawHeight = img.height * (drawWidth / img.width);
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    // Add a slight scale up so it feels more immersive and fills space safely
    const scale = 1.05;
    const sWidth = drawWidth * scale;
    const sHeight = drawHeight * scale;
    const sOffsetX = offsetX - (sWidth - drawWidth) / 2;
    const sOffsetY = offsetY - (sHeight - drawHeight) / 2;

    // Use fast native drawing. Disabling image smoothing can sometimes improve performance
    // but we leave it default for image quality. 
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "medium";
    
    ctx.drawImage(img, sOffsetX, sOffsetY, sWidth, sHeight);
  };

  // Resize handler
  useEffect(() => {
    const resizeCanvas = () => {
      if (canvasRef.current) {
        // High devicePixelRatio drastically murders canvas fill performance on 4k screens.
        // Keep it mapped 1:1 logically to CSS for buttery 60fps scrolling on any device.
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        
        // Set CSS size
        canvasRef.current.style.width = `${window.innerWidth}px`;
        canvasRef.current.style.height = `${window.innerHeight}px`;
        
        // Redraw current frame
        drawImage(Math.round(frameIndex.get()));
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas(); // init scale
    
    return () => window.removeEventListener("resize", resizeCanvas);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update canvas when scroll index changes
  useMotionValueEvent(frameIndex, "change", (latest) => {
    const currentFrame = Math.round(latest);
    requestAnimationFrame(() => {
      drawImage(Math.max(1, Math.min(MAX_FRAMES, currentFrame)));
    });
  });

  return (
    <div ref={containerRef} className="fixed inset-0 w-screen h-screen z-0 bg-[#050505] pointer-events-none flex items-center justify-center">
      {!isAllLoaded && (
        <div className="absolute z-10 flex flex-col items-center justify-center text-white/50 text-sm font-medium tracking-wide">
          <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mb-3">
            <div 
              className="h-full bg-blue-500 transition-all duration-200" 
              style={{ width: `${(imagesLoaded / MAX_FRAMES) * 100}%` }}
            />
          </div>
          Preparing Sequence... {Math.round((imagesLoaded / MAX_FRAMES) * 100)}%
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full block object-cover will-change-transform"
      />
      {/* Subtle radial overlay for seamless blending */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_100%)] opacity-80 mix-blend-multiply"></div>
    </div>
  );
}
