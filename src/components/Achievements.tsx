import React from 'react';
import { motion } from 'motion/react';
import { Award, FileCheck2, ShieldAlert, Sparkles, Trophy } from 'lucide-react';
import { Achievement } from '../types';

interface AchievementsProps {
  achievements: Achievement[];
}

const getAchievementIcon = (iconName: string) => {
  switch (iconName) {
    case 'FileCheck2': return <FileCheck2 className="w-5 h-5 text-emerald-400" />;
    case 'Trophy': return <Trophy className="w-5 h-5 text-yellow-400" />;
    case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-orange-400" />;
    case 'Sparkles': return <Sparkles className="w-5 h-5 text-pink-400" />;
    default: return <Award className="w-5 h-5 text-purple-400" />;
  }
};

export default function Achievements({ achievements }: AchievementsProps) {
  return (
    <section id="achievements" className="relative py-24 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#FF3CAC] uppercase mb-2">
            MILESTONES & HONORS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white">
            Honors & <span className="bg-gradient-to-r from-[#FF3CAC] via-[#8B5CF6] to-[#00E5FF] bg-clip-text text-transparent">Achievements</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#FF3CAC] to-[#8B5CF6] mt-4" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-white/5 hover:from-[#FF3CAC]/20 hover:to-[#8B5CF6]/20 transition-all duration-300 shadow-lg cursor-pointer"
            >
              {/* Inner container */}
              <div className="bg-[#070718]/90 rounded-[23px] p-6 h-full flex flex-col justify-between border border-white/5 relative overflow-hidden">
                {/* Visual grid accent */}
                <div className="absolute top-0 right-0 w-8 h-8 opacity-[0.03] bg-white group-hover:opacity-[0.07] transition-all" />

                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 bg-slate-900/80 border border-white/5 rounded-xl group-hover:border-white/10 transition-colors overflow-hidden flex items-center justify-center">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.title} className="w-5 h-5 object-cover" />
                      ) : (
                        getAchievementIcon(item.iconName)
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 font-bold group-hover:text-white transition-colors">
                      {item.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-display font-bold text-white group-hover:text-[#FF3CAC] transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  {/* Issuer */}
                  <div className="text-[11px] font-mono text-[#8B5CF6] mt-1 font-semibold">
                    {item.issuer}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Optional Highlight Badge */}
                {item.highlight && (
                  <div className="mt-5 pt-4 border-t border-white/5">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9px] font-mono text-[#00E5FF] tracking-wider uppercase font-bold">
                      {item.highlight}
                    </span>
                  </div>
                )}

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
