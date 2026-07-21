import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="relative py-24 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#8B5CF6] uppercase mb-2">
            CLIENT ADVOCACY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white">
            Client <span className="bg-gradient-to-r from-[#8B5CF6] via-[#FF3CAC] to-[#00E5FF] bg-clip-text text-transparent">Endorsements</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#8B5CF6] to-[#FF3CAC] mt-4" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-white/5 hover:from-[#8B5CF6]/20 hover:to-[#FF3CAC]/20 transition-all duration-300 shadow-lg"
            >
              <div className="bg-[#070718]/90 rounded-[23px] p-8 h-full flex flex-col justify-between border border-white/5 relative overflow-hidden">
                <Quote className="absolute right-6 top-6 w-16 h-16 opacity-[0.03] text-[#8B5CF6]" />

                <div>
                  <p className="text-sm text-gray-300 leading-relaxed font-mono mb-6 italic relative z-10">
                    "{item.content}"
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/10">
                    <img
                      src={item.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-display font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
