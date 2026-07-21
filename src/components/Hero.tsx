import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Code, Cpu, MessageSquare, Music, Sparkles } from 'lucide-react';
import { portfolioData } from '../data';

// Custom counter component for elite stats reveal
function StatCounter({ value, label, suffix }: { value: string; label: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const targetNum = parseInt(value, 10);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let observer: IntersectionObserver;
    let animId: number;
    let startTime: number | null = null;
    const duration = 1500; // 1.5 seconds count duration

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min(1, (timestamp - startTime) / duration);
      // Ease out quad
      const easedProgress = progress * (2 - progress);
      setCount(Math.floor(easedProgress * targetNum));

      if (progress < 1) {
        animId = requestAnimationFrame(animate);
      } else {
        setCount(targetNum);
      }
    };

    if (ref.current) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            animId = requestAnimationFrame(animate);
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(ref.current);
    }

    return () => {
      if (observer) observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, [targetNum]);

  return (
    <div ref={ref} className="text-center md:text-left px-4 md:px-6 py-4 relative group select-none">
      {/* Tiny corner tech ticks */}
      <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#00E5FF]/40" />
      <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#8B5CF6]/40" />

      <div className="text-4xl lg:text-5xl font-mono font-bold bg-gradient-to-r from-white via-cyan-100 to-[#00E5FF] bg-clip-text text-transparent tracking-tighter">
        {count}
        <span className="text-[#00E5FF] font-sans">{suffix}</span>
      </div>
      <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mt-1 group-hover:text-gray-300 transition-colors">
        {label}
      </div>
    </div>
  );
}

export default function Hero({ personalInfo }: { personalInfo?: any }) {
  const [typedText, setTypedText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const titles = ['Full-Stack Developer', 'AI Specialist', 'Sound Designer', 'Creative Technologist'];
  
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // For scroll-linked micro animations
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.85]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.98]);
  const yOffset = useTransform(scrollY, [0, 500], [0, 40]);

  // Typing effect loop
  useEffect(() => {
    let timer: any;
    const currentFullTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 35 : 75;

    const handleType = () => {
      if (!isDeleting) {
        setTypedText(currentFullTitle.substring(0, typedText.length + 1));
        if (typedText === currentFullTitle) {
          timer = setTimeout(() => setIsDeleting(true), 1600); // Wait on full text
        } else {
          timer = setTimeout(handleType, typingSpeed);
        }
      } else {
        setTypedText(currentFullTitle.substring(0, typedText.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        } else {
          timer = setTimeout(handleType, typingSpeed);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, titleIndex]);

  // 3D Card Hover Tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coords relative to card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Convert to max 12 degrees rotation
    const rotX = -(mouseY / height) * 16;
    const rotY = (mouseX / width) * 16;

    setTilt({ x: rotX, y: rotY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const scrollToProjects = () => {
    const projSection = document.getElementById('projects');
    if (projSection) {
      projSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col justify-center items-center pt-24 pb-12 overflow-hidden select-none"
    >
      <motion.div 
        style={{ opacity: heroOpacity, scale: heroScale, y: yOffset }}
        className="max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10"
      >
        
        {/* HERO LEFT: Text & Core Actions */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          {/* Pulser Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0a0f2b]/80 border border-[#00E5FF]/20 rounded-full mb-6 shadow-[0_0_15px_rgba(0,229,255,0.08)] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E5FF]"></span>
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#00E5FF] uppercase font-bold">
              Available for opportunities
            </span>
          </motion.div>

          {/* Core Introduction */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium tracking-tight text-white mb-4 leading-none"
          >
            <span className="text-gray-400 block text-lg font-mono tracking-widest uppercase mb-2">
              {(personalInfo || portfolioData.personalInfo).subtitle}
            </span>
            <span className="relative bg-gradient-to-r from-white via-slate-100 to-[#8B5CF6] bg-clip-text text-transparent">
              {(personalInfo || portfolioData.personalInfo).name}
            </span>
          </motion.h1>

          {/* Interactive Code Tag with Typing Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-4 py-2.5 bg-[#0a0a1f]/85 border border-[#8B5CF6]/20 rounded-xl mb-6 font-mono text-sm shadow-[0_0_20px_rgba(139,92,246,0.06)] backdrop-blur-md text-white/95"
          >
            <span className="text-[#8B5CF6] font-bold">&lt;</span>
            <span className="font-bold text-white tracking-wide">
              {typedText}
            </span>
            <span className="animate-pulse text-[#00E5FF] font-black">|</span>
            <span className="text-[#8B5CF6] font-bold"> /&gt;</span>
          </motion.div>

          {/* Bio Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm md:text-base text-gray-400 leading-relaxed max-w-xl mb-8"
          >
            {(personalInfo || portfolioData.personalInfo).bio}
          </motion.p>

          {/* Action Callouts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-12 w-full sm:w-auto"
          >
            <button
              onClick={scrollToProjects}
              className="magnetic-btn w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#00BFFF] text-white font-sans text-xs uppercase tracking-wider font-black rounded-xl shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(0,229,255,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border border-white/10 cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={scrollToContact}
              className="magnetic-btn w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-4 bg-[#0c0f24]/75 hover:bg-[#121635]/80 border border-white/10 text-white font-sans text-xs uppercase tracking-wider font-bold rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.3)] hover:border-white/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#00E5FF]" />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Statistics Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-4 w-full pt-8 border-t border-white/5 bg-[#03030c]/10 backdrop-blur-sm rounded-2xl"
          >
            {((personalInfo || portfolioData.personalInfo).stats || []).map((stat: any, idx: number) => (
              <StatCounter 
                key={idx} 
                value={stat.value} 
                label={stat.label} 
                suffix={stat.suffix} 
              />
            ))}
          </motion.div>

        </div>

        {/* HERO RIGHT: Interactive 3D Hologram Centerpiece */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-12">
          
          {/* Circular Neon Halo Orbits */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            {/* Outer Slow Ring */}
            <div className="absolute w-[360px] h-[360px] md:w-[420px] md:h-[420px] rounded-full border border-dashed border-[#8B5CF6]/15 animate-[spin_50s_linear_infinite]" />
            {/* Medium Fast Ring */}
            <div className="absolute w-[300px] h-[300px] md:w-[350px] md:h-[350px] rounded-full border border-[#00E5FF]/10 animate-[spin_30s_linear_infinite_reverse] shadow-[0_0_20px_rgba(0,229,255,0.03)]" />
            {/* Inner Ring with neon glow */}
            <div className="absolute w-[240px] h-[240px] md:w-[280px] md:h-[280px] rounded-full border border-gradient-to-r from-[#8B5CF6]/30 to-[#FF3CAC]/30 animate-[spin_18s_linear_infinite]" />
          </div>

          {/* Floating Cyber Particle Badges / Orbiters */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-10 left-12 p-2.5 bg-slate-900/80 border border-[#8B5CF6]/20 rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.15)] flex items-center justify-center pointer-events-none z-20 backdrop-blur-md text-[#8B5CF6]"
          >
            <Code className="w-4 h-4" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-12 right-10 p-2.5 bg-slate-900/80 border border-[#00E5FF]/20 rounded-xl shadow-[0_0_15px_rgba(0,229,255,0.15)] flex items-center justify-center pointer-events-none z-20 backdrop-blur-md text-[#00E5FF]"
          >
            <Cpu className="w-4 h-4" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-2/3 left-6 p-2.5 bg-slate-900/80 border border-[#FF3CAC]/20 rounded-xl shadow-[0_0_15px_rgba(255,60,172,0.15)] flex items-center justify-center pointer-events-none z-20 backdrop-blur-md text-[#FF3CAC]"
          >
            <Music className="w-4 h-4" />
          </motion.div>

          {/* 3D Tilting Hologram Frame */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: tilt.x === 0 ? 'all 0.5s ease-out' : 'none'
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-[250px] h-[330px] md:w-[280px] md:h-[370px] rounded-3xl p-1 bg-gradient-to-b from-[#8B5CF6]/30 via-[#00E5FF]/20 to-[#FF3CAC]/30 shadow-[0_15px_50px_rgba(0,0,0,0.6)] z-10 cursor-pointer group"
          >
            {/* Hologram Scanner Line Effect overlay */}
            <div className="absolute inset-0 bg-transparent rounded-2xl pointer-events-none overflow-hidden z-20">
              <div className="w-full h-[3px] bg-cyan-400 opacity-40 absolute left-0 right-0 animate-[scan_3s_linear_infinite]" />
              {/* Radial reflection sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>

            {/* Inner Content frame */}
            <div className="w-full h-full bg-[#070718]/90 rounded-[22px] overflow-hidden relative flex flex-col justify-end p-6 border border-white/5">
              
              {/* Outer Neon Glare behind portrait */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/5 to-[#00E5FF]/10 z-0 pointer-events-none" />

              {/* Aarav Portrait Image */}
              <img 
                src={(personalInfo || portfolioData.personalInfo).avatarUrl} 
                alt="Aarav Malik Portrait" 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 mix-blend-luminosity hover:mix-blend-normal"
              />

              {/* Bottom Holographic metadata */}
              <div className="relative z-10 pt-4 border-t border-white/10 bg-black/60 backdrop-blur-sm p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-mono tracking-widest text-[#00E5FF] uppercase font-bold">
                    SYSTEM IDENTITY
                  </div>
                  <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6] animate-pulse" />
                </div>
                <div className="text-white font-display text-lg font-bold mt-1">
                  {(personalInfo || portfolioData.personalInfo).name}
                </div>
                <div className="text-[9px] font-mono text-gray-400 mt-0.5">
                  ID: AM-3000.DEV // LOC: ASIA
                </div>
              </div>
            </div>
          </motion.div>

        </div>

      </motion.div>
    </section>
  );
}
