import React from 'react';
import { motion } from 'motion/react';
import { Brain, Code, Cpu, Music, Shuffle, Sparkles, Zap } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  services: Service[];
}

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Brain': return <Brain className="w-6 h-6 text-[#00E5FF]" />;
    case 'Code': return <Code className="w-6 h-6 text-[#8B5CF6]" />;
    case 'Cpu': return <Cpu className="w-6 h-6 text-[#FF3CAC]" />;
    case 'Music': return <Music className="w-6 h-6 text-yellow-400" />;
    case 'Workflow': return <Shuffle className="w-6 h-6 text-emerald-400" />;
    case 'Zap': return <Zap className="w-6 h-6 text-pink-400" />;
    default: return <Sparkles className="w-6 h-6 text-purple-400" />;
  }
};

export default function Services({ services }: ServicesProps) {
  if (!services || services.length === 0) return null;

  return (
    <section id="services" className="relative py-24 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#00E5FF] uppercase mb-2">
            SOLUTION ARCHITECTURES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white">
            Professional <span className="bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#FF3CAC] bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] mt-4" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-white/5 hover:from-[#00E5FF]/20 hover:to-[#8B5CF6]/20 transition-all duration-300 shadow-lg cursor-pointer"
            >
              <div className="bg-[#070718]/90 rounded-[23px] p-6 h-full flex flex-col justify-between border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-8 h-8 opacity-[0.03] bg-white group-hover:opacity-[0.07] transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-slate-900/80 border border-white/5 rounded-2xl group-hover:border-white/10 transition-colors overflow-hidden flex items-center justify-center">
                      {getServiceIcon(item.iconName)}
                    </div>
                  </div>

                  <h3 className="text-lg font-display font-semibold text-white mb-3 group-hover:text-[#00E5FF] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-400 leading-relaxed font-mono">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
