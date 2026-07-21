import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Facebook, Github, Instagram, Linkedin, MessageSquare, Settings, Twitter, Youtube } from 'lucide-react';
import { portfolioData } from '../data';

interface FooterProps {
  onOpenAdmin?: () => void;
  socialLinks?: any[];
  personalInfo?: any;
}

// Social links icon selector
const getSocialIcon = (name: string) => {
  switch (name) {
    case 'GitHub': return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>;
    case 'LinkedIn': return <Linkedin className="w-5 h-5" />;
    case 'Instagram': return <Instagram className="w-5 h-5" />;
    case 'YouTube': return <Youtube className="w-5 h-5" />;
    case 'Facebook': return <Facebook className="w-5 h-5" />;
    case 'X (Twitter)': return <Twitter className="w-5 h-5" />;
    default: return <MessageSquare className="w-5 h-5" />;
  }
};

export default function Footer({ onOpenAdmin, socialLinks, personalInfo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#040412]/90 border-t border-white/5 pt-16 pb-12 select-none overflow-hidden">
      
      {/* Visual Ambient Glow background */}
      <div className="absolute bottom-0 right-1/4 w-[35vw] h-[35vw] rounded-full bg-[#8B5CF6]/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[35vw] h-[35vw] rounded-full bg-[#00E5FF]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
        
        {/* Upper Segment */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/5 items-center">
          
          {/* Logo & Bio Column */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2.5 font-bold text-xl tracking-wider cursor-pointer font-display z-10 text-white bg-transparent border-none outline-none mb-4"
            >
              <div className="relative w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(139,92,246,0.15)] group">
                {personalInfo?.logoUrl ? (
                  <img
                    src={personalInfo.logoUrl}
                    alt="Aarav Malik Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <span className="bg-gradient-to-r from-white via-cyan-100 to-[#00E5FF] bg-clip-text text-transparent font-black">AM</span>
                )}
              </div>
              <span className="font-display font-medium text-white tracking-tight">Aarav Malik</span>
            </button>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              Crafting premium high-fidelity web experiences at the intersection of logical engineering, AI systems, and generative audio design.
            </p>
          </div>

          {/* Social Links Block */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#00E5FF] uppercase mb-4 block">
              LINK MATRIX // SOCIAL NODES
            </span>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              {(socialLinks || portfolioData.socialLinks).map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: `0 0 15px ${link.glowColor}`,
                    borderColor: link.color
                  }}
                  className="w-10 h-10 rounded-xl bg-[#07071c] border border-white/5 hover:border-white/20 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
                  style={{ color: link.color }}
                  title={link.name}
                >
                  {getSocialIcon(link.name)}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Scroll to Top Column */}
          <div className="md:col-span-2 flex justify-center md:justify-end">
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="magnetic-btn w-12 h-12 rounded-xl bg-slate-900 hover:bg-[#07071a] border border-white/10 text-[#00E5FF] flex items-center justify-center cursor-pointer shadow-md"
              title="Return to top coordinates"
            >
              <ArrowUp className="w-5 h-5 text-glow-cyan animate-pulse" />
            </motion.button>
          </div>

        </div>

        {/* Lower Segment / Copyright and metadata */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-[11px] font-mono text-gray-500">
          <div>
            &copy; {currentYear} AARAV MALIK. ALL PERMISSIONS ACKNOWLEDGED.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4">
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/5 hover:bg-[#00E5FF]/10 border border-white/5 hover:border-[#00E5FF]/30 text-gray-400 hover:text-[#00E5FF] rounded-lg transition-all cursor-pointer font-mono text-[9px] uppercase font-bold tracking-widest outline-none shadow-sm"
                title="Unlock System Console"
              >
                <Settings className="w-3.5 h-3.5 animate-[spin_12s_linear_infinite]" />
                <span>Console</span>
              </button>
            )}
            <div className="flex items-center gap-1.5 text-glow-cyan">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>METRIC CLOCK STATUS // ACTIVE RUNTIME</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
