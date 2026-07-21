import React, { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Play, Search, Sparkles, Download } from 'lucide-react';
import { portfolioData } from '../data';
import { Project } from '../types';

// Single interactive 3D Project Card
function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Cursor coordinates relative to card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Convert to max 12 degrees rotation
    const rotX = -(mouseY / height) * 14;
    const rotY = (mouseX / width) * 14;

    setTilt({ x: rotX, y: rotY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: tilt.x === 0 ? 'all 0.5s ease-out' : 'none'
      }}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="interactive-card relative w-full rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-white/5 hover:from-[#8B5CF6]/30 hover:to-[#00E5FF]/30 shadow-[0_15px_35px_rgba(0,0,0,0.55)] transition-colors duration-500 cursor-pointer overflow-hidden group"
      data-cursor-text="VIEW"
    >
      {/* Glare sheen reflection overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none z-10" />

      {/* Core Container */}
      <div className="bg-[#070718]/90 rounded-[23px] overflow-hidden relative border border-white/5 z-0 flex flex-col h-full">
        
        {/* Project Card Image preview with badges */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/5">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none brightness-90 group-hover:brightness-100"
          />
          {/* Cover gradient layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070718] via-[#070718]/10 to-transparent opacity-60" />

          {/* Badges strip on top left/right */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {project.isLive && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 rounded-full text-[9px] font-mono tracking-wider uppercase font-black shadow-[0_0_10px_rgba(16,185,129,0.15)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            )}
            {project.isFeatured && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#8B5CF6]/20 border border-[#8B5CF6]/35 text-[#c084fc] rounded-full text-[9px] font-mono tracking-wider uppercase font-black shadow-[0_0_10px_rgba(139,92,246,0.15)]">
                <Sparkles className="w-2.5 h-2.5 text-[#8B5CF6] animate-pulse" />
                Featured
              </span>
            )}
          </div>

          <div className="absolute top-4 right-4 bg-slate-950/80 border border-white/10 px-2.5 py-1 rounded-full text-[9px] font-mono text-[#00E5FF] tracking-wider uppercase">
            {project.category}
          </div>
        </div>

        {/* Project details area */}
        <div className="p-6 flex flex-col justify-between flex-grow">
          <div>
            {/* Title with Parallax 3D Depth offset */}
            <h3 
              style={{ transform: isHovered ? 'translateZ(15px)' : 'none' }}
              className="text-xl font-display font-bold text-white group-hover:text-[#00E5FF] transition-colors duration-300"
            >
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-xs text-gray-400 mt-2.5 leading-relaxed">
              {project.description}
            </p>

            {/* Technology Chips list */}
            <div 
              style={{ transform: isHovered ? 'translateZ(10px)' : 'none' }}
              className="flex flex-wrap gap-1.5 mt-4 transition-transform duration-300"
            >
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-white/[0.03] border border-white/5 rounded-md text-[10px] font-mono text-gray-400 group-hover:text-[#00E5FF]/90 group-hover:border-[#00E5FF]/20 transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Core metrics details & Action Buttons link */}
          <div className="mt-6 pt-5 border-t border-white/5 flex flex-col gap-4">
            
            {/* Horizontal custom stats columns */}
            {project.stats && (
              <div className="grid grid-cols-2 gap-2 text-center">
                {project.stats.map((stat, i) => (
                  <div key={i} className="p-2 bg-white/[0.01] border border-white/5 rounded-xl">
                    <div className="text-[10px] font-mono text-gray-500 uppercase">{stat.label}</div>
                    <div className="text-xs font-mono font-bold text-white mt-0.5">{stat.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Play Audio & Browse buttons stack */}
            <div className="flex flex-col gap-2.5">
              {(project.category === 'Music' || project.audioUrl) && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const trackUrl = project.audioUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
                    const event = new CustomEvent('play-portfolio-audio', {
                      detail: {
                        title: project.title,
                        artist: 'Aarav Malik Music',
                        url: trackUrl
                      }
                    });
                    window.dispatchEvent(event);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#FF3CAC] to-[#8B5CF6] hover:from-[#ff4ca3] hover:to-[#9a70ff] text-white rounded-xl text-[11px] font-mono font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_4px_15px_rgba(255,60,172,0.15)] outline-none cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white text-white" />
                  <span>Play Music Track</span>
                </button>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  onClick={(e) => e.stopPropagation()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/30 hover:border-[#00E5FF]/60 text-[#00E5FF] hover:text-white rounded-xl text-[11px] font-mono font-bold uppercase tracking-widest transition-all duration-300 decoration-none outline-none"
                >
                  <span>Open Web / App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {project.fileUrl && (
                <a
                  href={project.fileUrl}
                  download={project.fileName || `${project.title.toLowerCase().replace(/\s+/g, '_')}_file`}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-cyan-400/30 hover:border-cyan-400/60 text-[#00E5FF] hover:text-white rounded-xl text-[11px] font-mono font-bold uppercase tracking-widest transition-all duration-300 decoration-none outline-none cursor-pointer"
                  title={`Download product asset: ${project.fileName || 'Asset'}`}
                >
                  <Download className="w-3.5 h-3.5 text-[#00E5FF] animate-bounce" />
                  <span>Download File</span>
                  <span className="text-[9px] text-gray-500 font-sans tracking-tight">({project.fileName || 'Attached Asset'})</span>
                </a>
              )}
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Dynamically calculate categories from all project objects, preserving defaults
  const dynamicCategories = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
  const defaultCategories = ['AI', 'Web', 'Music', 'Automation'];
  const categories = ['All', ...Array.from(new Set([...defaultCategories, ...dynamicCategories]))];

  // Query Filter and Category Filter
  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="relative min-h-screen py-24 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#FF3CAC] uppercase mb-2">
            WHAT I'VE BUILT
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white">
            My <span className="bg-gradient-to-r from-[#FF3CAC] via-[#8B5CF6] to-[#00E5FF] bg-clip-text text-transparent">Creative Portfolio</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#FF3CAC] to-[#8B5CF6] mt-4" />
        </div>

        {/* Search & Categories filtering panel */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 bg-[#0a0a1f]/40 p-4 border border-white/5 rounded-3xl backdrop-blur-md">
          
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono rounded-xl uppercase tracking-wider transition-all duration-300 select-none cursor-pointer border-none bg-transparent outline-none ${
                  selectedCategory === cat
                    ? 'bg-[#FF3CAC] text-white font-bold shadow-[0_0_12px_rgba(255,60,172,0.35)] scale-[1.03]'
                    : 'bg-white/[0.01] border border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box input with glow ring */}
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search by title, tag, stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#050510]/80 border border-white/5 hover:border-white/15 focus:border-[#00E5FF]/50 text-xs font-mono text-white rounded-xl placeholder-gray-600 focus:outline-none focus:shadow-[0_0_15px_rgba(0,229,255,0.1)] transition-all"
            />
          </div>

        </div>

        {/* Dynamic Project Grid with layout layout transitions */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty status message */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-gray-500 font-mono text-sm uppercase tracking-widest border border-dashed border-white/5 rounded-3xl bg-white/[0.01]"
          >
            NO ALIGNED ARTIFACTS LOCATED
          </motion.div>
        )}

      </div>
    </section>
  );
}
