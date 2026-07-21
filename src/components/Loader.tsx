import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
  logoUrl?: string;
}

const loadingStatuses = [
  'INITIALIZING QUANTUM RUNTIME',
  'ESTABLISHING GRID COORDINATES',
  'STABILIZING 3D PROJECTIONS',
  'SYNCHRONIZING PORTFOLIO MODULES',
  'CALIBRATING AESTHETICS ENGINE',
  'SYSTEM READY'
];

export default function Loader({ onComplete, logoUrl }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Loading percentage animation
  useEffect(() => {
    let timer: any;
    const start = Date.now();
    const duration = 2000; // 2 seconds luxury intro

    const update = () => {
      const elapsed = Date.now() - start;
      const currentProgress = Math.min(100, Math.floor((elapsed / duration) * 100));
      
      setProgress(currentProgress);
      
      // Update status text based on progress
      const statIdx = Math.min(
        loadingStatuses.length - 1,
        Math.floor((currentProgress / 100) * loadingStatuses.length)
      );
      setStatusIndex(statIdx);

      if (currentProgress < 100) {
        timer = setTimeout(update, 16); // ~60fps check
      } else {
        // Hold on 100% for 300ms before transition
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 800); // Allow exit animations to finish
        }, 300);
      }
    };

    update();
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Luxury particle reveal effect on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particles array
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }

    const particles: Particle[] = [];
    const colors = ['#8B5CF6', '#00E5FF', '#FF3CAC', '#ffffff'];

    // Generate background nodes
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    let animId: number;
    const draw = () => {
      ctx.fillStyle = '#050510';
      ctx.fillRect(0, 0, width, height);

      // Web connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.fillStyle = p1.color;
        ctx.globalAlpha = p1.alpha;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.strokeStyle = '#00BFFF';
            ctx.globalAlpha = (1 - dist / 150) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw active scanner lines
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.08)';
      ctx.lineWidth = 1;
      const scanY = (Date.now() * 0.15) % height;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050510] overflow-hidden select-none"
        >
          {/* Ambient Particles in Loader */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

          {/* Glowing Vignette */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#050510]/90 pointer-events-none" />

          {/* Loader Centered Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* AM Luxury Monogram Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-24 h-24 mb-8 flex items-center justify-center"
            >
              {/* Outer Circular Ring with rotating dash array */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="url(#loaderGrad)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="283"
                  animate={{ 
                    strokeDashoffset: [283, 0],
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    strokeDashoffset: { duration: 2, ease: "easeInOut" },
                    rotate: { duration: 8, ease: "linear", repeat: Infinity }
                  }}
                />
                <defs>
                  <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="50%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#FF3CAC" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Inner Monogram Text or Image Logo */}
              <motion.div 
                animate={{ 
                  textShadow: !logoUrl ? [
                    "0 0 10px rgba(0, 229, 255, 0.4)",
                    "0 0 25px rgba(139, 92, 246, 0.7)",
                    "0 0 10px rgba(0, 229, 255, 0.4)"
                  ] : "none"
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 flex items-center justify-center overflow-hidden"
              >
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo" className="w-full h-full object-cover rounded-full" />
                ) : (
                  <span className="text-3xl font-bold tracking-wider font-display bg-gradient-to-r from-white via-cyan-100 to-indigo-100 bg-clip-text text-transparent">
                    AM
                  </span>
                )}
              </motion.div>
            </motion.div>

            {/* Percentage Indicator */}
            <div className="text-5xl font-mono font-medium text-white mb-2 tracking-tighter flex items-baseline">
              <motion.span
                key={progress}
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="inline-block"
              >
                {progress}
              </motion.span>
              <span className="text-xl text-[#00E5FF] font-sans ml-1 font-semibold">%</span>
            </div>

            {/* Tech Status Logs */}
            <div className="h-6 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={statusIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="text-[10px] font-mono tracking-[0.25em] text-[#00E5FF]/80 uppercase"
                >
                  {loadingStatuses[statusIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Progress line with glow */}
            <div className="w-56 h-[2px] bg-white/10 mt-6 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#00E5FF] to-[#FF3CAC] rounded-full shadow-[0_0_10px_rgba(0,229,255,0.7)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
