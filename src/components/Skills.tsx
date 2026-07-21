import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Code, Cpu, Layers, Music, Palette, Settings, Sparkles } from 'lucide-react';
import { portfolioData } from '../data';
import { Skill } from '../types';

// Skill icons map
const getSkillIcon = (iconName: string) => {
  switch (iconName) {
    case 'React': return <Code className="w-4 h-4 text-cyan-400" />;
    case 'Next': return <Layers className="w-4 h-4 text-white" />;
    case 'Node': return <Cpu className="w-4 h-4 text-emerald-400" />;
    case 'TypeScript': return <Code className="w-4 h-4 text-blue-400" />;
    case 'Python': return <Cpu className="w-4 h-4 text-yellow-400" />;
    case 'Brain': return <Brain className="w-4 h-4 text-purple-400" />;
    case 'Palette': return <Palette className="w-4 h-4 text-pink-400" />;
    case 'Workflow': return <Settings className="w-4 h-4 text-orange-400" />;
    case 'Music': return <Music className="w-4 h-4 text-fuchsia-400" />;
    default: return <Settings className="w-4 h-4 text-gray-400" />;
  }
};

export default function Skills({ skills, personalInfo }: { skills: Skill[]; personalInfo?: any }) {
  // Radar chart axis properties
  const axes = [
    { label: 'Web Dev', key: 'Web', value: personalInfo?.skillMatrixWeb ?? 83, angle: 0 },
    { label: 'AI/ML', key: 'AI/ML', value: personalInfo?.skillMatrixAIML ?? 77, angle: 60 },
    { label: 'Design', key: 'Design', value: personalInfo?.skillMatrixDesign ?? 76, angle: 120 },
    { label: 'Automation', key: 'Automation', value: personalInfo?.skillMatrixAutomation ?? 77, angle: 180 },
    { label: 'Tools/Infra', key: 'Tools', value: personalInfo?.skillMatrixTools ?? 82, angle: 240 },
    { label: 'Sound/Music', key: 'Music', value: personalInfo?.skillMatrixMusic ?? 75, angle: 300 },
  ];
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Web' | 'AI/ML' | 'Design' | 'Automation' | 'Tools' | 'Music'>('All');
  const [hoveredAxis, setHoveredAxis] = useState<string | null>(null);
  const [animatedPolygonPoints, setAnimatedPolygonPoints] = useState('');
  const [radarScale, setRadarScale] = useState(0);

  const categories = ['All', 'Web', 'AI/ML', 'Design', 'Automation', 'Tools', 'Music'];

  // Map skills to filter
  const filteredSkills = skills.filter(
    (skill) => selectedCategory === 'All' || skill.category === selectedCategory
  );

  // Radar Chart Trigonometry Math
  const radius = 100;
  const centerX = 150;
  const centerY = 150;

  // Convert polar to cartesian
  const getCoords = (angleInDegrees: number, value: number, radialFactor = 1.0) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
    const currentRadius = radius * (value / 100) * radialFactor;
    return {
      x: centerX + currentRadius * Math.cos(angleInRadians),
      y: centerY + currentRadius * Math.sin(angleInRadians),
    };
  };

  // Generate Radar Chart Rings
  const radarRings = [0.25, 0.5, 0.75, 1.0];

  // Animate the radar chart entrance
  useEffect(() => {
    const timer = setTimeout(() => {
      setRadarScale(1);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  // Compute active polygon coordinates
  useEffect(() => {
    const points = axes.map((axis) => {
      const coords = getCoords(axis.angle, axis.value, radarScale);
      return `${coords.x},${coords.y}`;
    }).join(' ');
    setAnimatedPolygonPoints(points);
  }, [radarScale]);

  return (
    <section id="skills" className="relative min-h-screen py-24 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#00E5FF] uppercase mb-2">
            WHAT I KNOW
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white">
            My <span className="bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#FF3CAC] bg-clip-text text-transparent">Creative Skills</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] mt-4" />
        </div>

        {/* Upper Dashboard Grid: Top stats & Custom Radar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* SKILLS LEFT: 6 Core Distribution circular badges */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {axes.map((axis) => (
              <motion.div
                key={axis.key}
                whileHover={{ scale: 1.05 }}
                className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden backdrop-blur-md ${
                  selectedCategory === axis.key 
                    ? 'bg-[#0a0a24]/80 border-[#00E5FF]/40 shadow-[0_0_20px_rgba(0,229,255,0.15)]' 
                    : 'bg-[#0a0a1a]/40 border-white/5 hover:border-white/15'
                }`}
                onClick={() => setSelectedCategory(axis.key as any)}
              >
                {/* Tech detail indicator lines */}
                <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/10" />
                <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/10" />

                {/* Circular Percentage gauge using SVG */}
                <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    {/* Ring background */}
                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="2.5" />
                    {/* Glowing progress ring */}
                    <motion.circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      stroke={axis.key === 'Web' || axis.key === 'Tools' ? 'url(#gradCyan)' : 'url(#gradPurple)'}
                      strokeWidth="2.5"
                      strokeDasharray="100"
                      initial={{ strokeDashoffset: 100 }}
                      whileInView={{ strokeDashoffset: 100 - axis.value }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="gradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00E5FF" />
                        <stop offset="100%" stopColor="#00BFFF" />
                      </linearGradient>
                      <linearGradient id="gradPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="100%" stopColor="#FF3CAC" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute text-sm font-mono font-bold text-white">
                    {axis.value}%
                  </div>
                </div>

                <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                  {axis.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* SKILLS RIGHT: Dynamic Interactive Radar Chart */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="p-6 bg-[#0a0a1f]/45 border border-white/5 rounded-3xl backdrop-blur-lg shadow-[0_15px_35px_rgba(0,0,0,0.4)] relative overflow-hidden flex flex-col items-center">
              
              <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-400 font-mono">
                <Sparkles className="w-3 h-3 text-[#00E5FF] animate-pulse" />
                <span>INTELLIGENCE MATRIX</span>
              </div>

              {/* The SVG Radar Canvas */}
              <svg 
                className="w-[280px] h-[280px] md:w-[320px] md:h-[320px]" 
                viewBox="0 0 300 300"
              >
                {/* 1. Concentric Background Rings */}
                {radarRings.map((scaleFactor, idx) => (
                  <polygon
                    key={idx}
                    points={axes.map((axis) => {
                      const coords = getCoords(axis.angle, 100, scaleFactor);
                      return `${coords.x},${coords.y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.04)"
                    strokeWidth="1"
                  />
                ))}

                {/* 2. Axis Spokes lines */}
                {axes.map((axis, idx) => {
                  const end = getCoords(axis.angle, 100);
                  return (
                    <line
                      key={idx}
                      x1={centerX}
                      y1={centerY}
                      x2={end.x}
                      y2={end.y}
                      stroke="rgba(255, 255, 255, 0.05)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* 3. Ratings Area Polygon */}
                {animatedPolygonPoints && (
                  <motion.polygon
                    points={animatedPolygonPoints}
                    fill="rgba(0, 229, 255, 0.09)"
                    stroke="url(#radarStrokeGrad)"
                    strokeWidth="2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                )}

                {/* Gradients */}
                <defs>
                  <linearGradient id="radarStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#FF3CAC" />
                  </linearGradient>
                </defs>

                {/* 4. Axis Data Points Circles */}
                {axes.map((axis, idx) => {
                  const pt = getCoords(axis.angle, axis.value, radarScale);
                  return (
                    <g 
                      key={idx} 
                      onMouseEnter={() => setHoveredAxis(axis.key)}
                      onMouseLeave={() => setHoveredAxis(null)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={hoveredAxis === axis.key ? 6 : 4}
                        fill={hoveredAxis === axis.key ? '#ffffff' : '#00E5FF'}
                        stroke="#0a0a1f"
                        strokeWidth="1.5"
                        className="transition-all duration-200"
                      />
                      {/* Floating tooltip metrics inside chart */}
                      {hoveredAxis === axis.key && (
                        <g>
                          <rect
                            x={pt.x > centerX ? pt.x - 75 : pt.x - 5}
                            y={pt.y > centerY ? pt.y - 45 : pt.y - 15}
                            width="80"
                            height="24"
                            rx="5"
                            fill="#050510"
                            stroke="#00E5FF"
                            strokeWidth="1"
                          />
                          <text
                            x={pt.x > centerX ? pt.x - 35 : pt.x + 35}
                            y={pt.y > centerY ? pt.y - 29 : pt.y + 1}
                            fill="#ffffff"
                            fontSize="10"
                            fontFamily="monospace"
                            textAnchor="middle"
                            fontWeight="bold"
                          >
                            LVL: {axis.value}%
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* 5. Labels on chart endpoints */}
                {axes.map((axis, idx) => {
                  const coords = getCoords(axis.angle, 116);
                  return (
                    <text
                      key={idx}
                      x={coords.x}
                      y={coords.y}
                      fill={hoveredAxis === axis.key ? '#00E5FF' : '#9ca3af'}
                      fontSize="9"
                      fontFamily="monospace"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontWeight={hoveredAxis === axis.key ? 'bold' : 'normal'}
                      className="transition-colors duration-200 uppercase tracking-wider"
                    >
                      {axis.label}
                    </text>
                  );
                })}
              </svg>

              <div className="text-[9px] font-mono text-gray-500 mt-2 text-center uppercase tracking-widest leading-relaxed">
                * Interactive Radar chart. Hover endpoints to view rating levels.
              </div>

            </div>
          </div>

        </div>

        {/* Lower Grid: Tabs category switcher & Detailed list of specific skills */}
        <div className="flex flex-col gap-8">
          
          {/* Horizontal Category Pill Tabs */}
          <div className="flex flex-wrap justify-center gap-2 border-b border-white/5 pb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-5 py-2.5 text-xs font-mono rounded-full uppercase tracking-wider transition-all duration-300 select-none cursor-pointer border-none bg-transparent outline-none ${
                  selectedCategory === cat 
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-white font-bold shadow-[0_0_15px_rgba(139,92,246,0.25)] scale-[1.03]' 
                    : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid of Specific Skill Progress Bars with animation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8 bg-[#0a0a1a]/25 border border-white/5 rounded-3xl backdrop-blur-md">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="p-4 bg-slate-900/40 hover:bg-[#0c0f2d]/50 border border-white/5 hover:border-[#00E5FF]/20 rounded-2xl transition-all duration-300 group relative"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      {/* Floating glowing icon bubble */}
                      <div className="p-2 bg-slate-950/80 border border-white/5 rounded-xl group-hover:border-[#00E5FF]/30 transition-colors">
                        {getSkillIcon(skill.iconName)}
                      </div>
                      <span className="text-sm font-display font-medium text-white group-hover:text-[#00E5FF] transition-colors">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-semibold text-gray-500 group-hover:text-white transition-colors">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progressive Skill bar track with glow */}
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.0, ease: 'easeOut', delay: 0.1 }}
                      className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] rounded-full group-hover:shadow-[0_0_8px_rgba(0,229,255,0.7)] transition-shadow"
                    />
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
