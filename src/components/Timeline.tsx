import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, Code, GraduationCap, Rocket, Star, Trophy } from 'lucide-react';
import { TimelineItem } from '../types';

interface TimelineProps {
  items: TimelineItem[];
}

const getTimelineIcon = (iconName: string) => {
  switch (iconName) {
    case 'Code': return <Code className="w-5 h-5 text-[#00E5FF]" />;
    case 'Server': return <Briefcase className="w-5 h-5 text-[#8B5CF6]" />;
    case 'Rocket': return <Rocket className="w-5 h-5 text-[#FF3CAC]" />;
    case 'Award': return <Trophy className="w-5 h-5 text-yellow-400" />;
    case 'TrendingUp': return <Star className="w-5 h-5 text-emerald-400" />;
    default: return <GraduationCap className="w-5 h-5 text-blue-400" />;
  }
};

export default function Timeline({ items }: TimelineProps) {
  // Sort timeline items by year asc (lower to higher numbers)
  const sortedItems = [...items].sort((a, b) => {
    const yearA = parseInt(a.year) || 0;
    const yearB = parseInt(b.year) || 0;
    return yearA - yearB;
  });

  return (
    <section id="timeline" className="relative py-24 select-none overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 w-full relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#8B5CF6] uppercase mb-2">
            MY JOURNEY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white">
            Interactive <span className="bg-gradient-to-r from-[#8B5CF6] via-[#00E5FF] to-[#FF3CAC] bg-clip-text text-transparent">Timeline</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] mt-4" />
        </div>

        {/* Timeline body with vertical line */}
        <div className="relative mt-12 max-w-4xl mx-auto">
          {/* Central Line on desktop, Left Line on Mobile */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8B5CF6]/30 via-[#00E5FF]/20 to-transparent transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {sortedItems.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row relative items-start md:items-center pl-10 pr-2 md:pl-0 md:pr-0 w-full ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Badge (Circle Icon) */}
                  <div className="absolute left-0 md:left-1/2 top-2 md:top-1/2 w-8 h-8 rounded-full bg-[#050510] border-2 border-[#00E5FF] flex items-center justify-center transform md:-translate-x-1/2 md:-translate-y-1/2 z-10 shadow-[0_0_12px_rgba(0,229,255,0.4)] overflow-hidden">
                    {item.logoUrl ? (
                      <img src={item.logoUrl} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                      getTimelineIcon(item.iconName)
                    )}
                  </div>

                  {/* Year Tag - Fixed position to avoid screen overflow */}
                  <div className="md:w-1/2 flex justify-start md:justify-center mb-2 md:mb-0 w-full">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00E5FF] tracking-wider uppercase font-bold shadow-md">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.year}
                    </span>
                  </div>

                  {/* Timeline Card */}
                  <div className="md:w-1/2 w-full">
                    <div className={isEven ? 'md:pr-8' : 'md:pl-8'}>
                      <div className="p-6 bg-[#0a0a1f]/50 border border-white/5 hover:border-[#00E5FF]/20 rounded-2xl backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-[1.01] relative group">
                        
                        {/* Interactive corner markers */}
                        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/10 group-hover:border-[#00E5FF]/40 transition-colors" />
                        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/10 group-hover:border-[#8B5CF6]/40 transition-colors" />

                        <div className="text-[9px] font-mono tracking-widest text-[#8B5CF6] uppercase font-bold mb-1">
                          {item.category}
                        </div>
                        <h3 className="text-lg font-display font-bold text-white group-hover:text-[#00E5FF] transition-colors duration-300">
                          {item.title}
                        </h3>
                        <h4 className="text-xs font-mono text-gray-400 mt-0.5">
                          {item.subtitle}
                        </h4>
                        
                        <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                          {item.description}
                        </p>

                        {item.points && item.points.length > 0 && (
                          <ul className="mt-4 space-y-2 border-t border-white/5 pt-4">
                            {item.points.map((point, pIdx) => (
                              <li key={pIdx} className="text-[11px] text-gray-400 flex items-start gap-2 leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] mt-1.5 shrink-0" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
