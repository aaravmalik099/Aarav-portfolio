import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Eye, Heart, Rocket, ShieldCheck, Sparkles, User } from 'lucide-react';

type TabType = 'story' | 'experience' | 'mission';

export default function About({ personalInfo }: { personalInfo?: any }) {
  const [activeTab, setActiveTab] = useState<TabType>('story');
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    const rotX = -(mouseY / height) * 10;
    const rotY = (mouseX / width) * 10;

    setTilt({ x: rotX, y: rotY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Content objects
  const tabContent = {
    story: {
      icon: <User className="w-5 h-5 text-[#8B5CF6]" />,
      title: personalInfo?.aboutStoryTitle || 'A Creative Engineering Odyssey',
      paragraphs: [
        personalInfo?.aboutStoryParagraph1 || 'I began my technology exploration in 2021, fascinated by the intersection of pure logic and visual design. What started as simple script writing soon transformed into a deep passion for full-stack engineering and generative AI integration.',
        personalInfo?.aboutStoryParagraph2 || 'Over the past years, I have collaborated with creators, founders, and cross-functional teams to build custom web applications, SaaS platforms, and automated developer pipelines.',
        personalInfo?.aboutStoryParagraph3 || 'I view code not merely as static instructions, but as a living canvas. Each margin, font size, and dynamic interaction is carefully configured to evoke a sense of professional ease and cinematic wonder.'
      ],
      bullets: [
        { label: personalInfo?.aboutStoryBullet1Label || 'Creative Tech Spec', text: personalInfo?.aboutStoryBullet1Text || 'Blurring boundaries of logic and art' },
        { label: personalInfo?.aboutStoryBullet2Label || 'Pixel Perfectionist', text: personalInfo?.aboutStoryBullet2Text || 'Strictest compliance to layout specs' },
        { label: personalInfo?.aboutStoryBullet3Label || 'Future Obsessed', text: personalInfo?.aboutStoryBullet3Text || 'Leveraging AI nodes to build faster' }
      ]
    },
    experience: {
      icon: <Award className="w-5 h-5 text-[#00E5FF]" />,
      title: personalInfo?.aboutExperienceTitle || 'Interactive Career Landmarks',
      timeline: personalInfo?.aboutExperienceTimeline || [
        {
          period: '2023 - PRESENT',
          role: 'Freelance Creative Developer',
          company: 'Global Innovators & Startups',
          desc: 'Architecting fully-custom web interfaces, fluid user journeys, and custom database modules with 100% responsive accuracy.'
        },
        {
          period: '2022 - 2023',
          role: 'Full-Stack Software Engineer Contributor',
          company: 'Aesthetic Web Labs',
          desc: 'Collaborated on open-source npm UI extensions and built optimized web tools leveraging next-gen build pipelines.'
        }
      ]
    },
    mission: {
      icon: <Rocket className="w-5 h-5 text-[#FF3CAC]" />,
      title: personalInfo?.aboutMissionTitle || 'Core Philosophy & Professional Mission',
      paragraphs: [
        personalInfo?.aboutMissionParagraph1 || 'To build digital tools that don\'t just perform tasks, but inspire users. I believe the future of software lies in high-fidelity interfaces coupled with intelligent background services.',
        personalInfo?.aboutMissionParagraph2 || 'My architectural target is to combine the robustness of modern web paradigms (React, Node, TypeScript) with the speed of serverless and AI-powered edge compute layers.'
      ],
      grids: [
        { title: personalInfo?.aboutMissionGrid1Title || 'Durable Integrity', desc: personalInfo?.aboutMissionGrid1Desc || 'Constructing robust schema structures and strict clean code standards.', icon: <ShieldCheck className="w-5 h-5 text-emerald-400" /> },
        { title: personalInfo?.aboutMissionGrid2Title || 'Aesthetic Vision', desc: personalInfo?.aboutMissionGrid2Desc || 'Polished typography paired with meticulous motion and layouts.', icon: <Eye className="w-5 h-5 text-cyan-400" /> },
        { title: personalInfo?.aboutMissionGrid3Title || 'User Empathy', desc: personalInfo?.aboutMissionGrid3Desc || 'Designing optimized experiences prioritizing accessibility and performance.', icon: <Heart className="w-5 h-5 text-pink-400" /> }
      ]
    }
  };

  return (
    <section id="about" className="relative min-h-screen py-24 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#8B5CF6] uppercase mb-2">
            WHO AM I?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white">
            My <span className="bg-gradient-to-r from-[#8B5CF6] via-[#00E5FF] to-[#FF3CAC] bg-clip-text text-transparent">Identity & Vision</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] mt-4" />
        </div>

        {/* Dual Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* ABOUT LEFT: 3D Profile Bento Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: tilt.x === 0 ? 'all 0.5s ease-out' : 'none'
              }}
              className="relative w-full max-w-[380px] rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-white/5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] cursor-pointer overflow-hidden group"
            >
              {/* Card Glare reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              {/* Core Container */}
              <div className="bg-[#070718]/90 rounded-[23px] p-6 relative border border-white/5 z-10 flex flex-col items-center">
                
                {/* Profile Photo Wrapper */}
                <div className="relative w-28 h-28 rounded-2xl mb-6 overflow-hidden border border-white/10 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                  <img
                    src={personalInfo?.avatarUrl || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300"}
                    alt="Aarav profile"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070718] via-transparent to-transparent opacity-40" />
                </div>

                {/* Identity labels */}
                <h3 className="text-xl font-display font-bold text-white mb-1">{personalInfo?.name || "Aarav Malik"}</h3>
                <p className="text-xs font-mono text-[#00E5FF] tracking-wider uppercase mb-6">&lt; {personalInfo?.title || "Creative Technologist"} /&gt;</p>

                {/* Info strip points */}
                <div className="w-full space-y-4 border-t border-white/5 pt-6 text-xs font-mono text-gray-400">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 uppercase">LOCATION</span>
                    <span className="text-white font-sans">{personalInfo?.location || "New Delhi, India"}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 uppercase">EMAIL</span>
                    <span className="text-white font-sans">{personalInfo?.email || "demo001pi@gmail.com"}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 uppercase">CURRENT FOCUS</span>
                    <span className="text-[#8B5CF6] font-sans font-semibold">{personalInfo?.currentFocus || "Web3 & Generative AI"}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 uppercase">INTERESTS</span>
                    <span className="text-white font-sans">{personalInfo?.interests || "Audio Design, Cyber Art"}</span>
                  </div>
                </div>

                {/* Sparkle decorative element */}
                <div className="mt-6 flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-400">
                  <Sparkles className="w-3 h-3 text-[#FF3CAC]" />
                  <span>CRAFTING BOLD FUTURES</span>
                </div>

              </div>
            </motion.div>
          </div>

          {/* ABOUT RIGHT: Interactive Glass Tabs Dashboard */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Tab Selection Buttons */}
            <div className="flex gap-2 p-1 bg-[#0a0a1a]/60 border border-white/5 rounded-2xl mb-8 max-w-md backdrop-blur-md">
              {(['story', 'experience', 'mission'] as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 relative py-3 text-xs font-mono uppercase tracking-wider rounded-xl transition-colors duration-300 select-none cursor-pointer border-none bg-transparent outline-none ${
                    activeTab === tab ? 'text-white font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeAboutTabGlow"
                      className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6]/25 to-[#00E5FF]/25 border border-[#8B5CF6]/20 rounded-xl -z-10 shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content Box */}
            <div className="relative p-6 md:p-8 bg-[#0a0a1f]/45 border border-white/5 rounded-3xl backdrop-blur-lg shadow-[0_10px_35px_rgba(0,0,0,0.3)] min-h-[350px] flex flex-col justify-between overflow-hidden">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="space-y-6"
                >
                  
                  {/* Tab Title Block */}
                  <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                    <div className="p-2 bg-slate-900/80 border border-white/10 rounded-xl shadow-md">
                      {tabContent[activeTab].icon}
                    </div>
                    <h4 className="text-xl md:text-2xl font-display font-medium text-white">
                      {tabContent[activeTab].title}
                    </h4>
                  </div>

                  {/* Story tab content */}
                  {activeTab === 'story' && tabContent.story.paragraphs && (
                    <div className="space-y-4">
                      {tabContent.story.paragraphs.map((p, i) => (
                        <p key={i} className="text-sm text-gray-400 leading-relaxed">
                          {p}
                        </p>
                      ))}

                      {/* Story bullet grids */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5">
                        {tabContent.story.bullets?.map((b: { label: string; text: string }, i: number) => (
                          <div key={i} className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-center">
                            <div className="text-xs font-mono text-[#00E5FF] font-bold uppercase">{b.label}</div>
                            <div className="text-[11px] text-gray-500 mt-1">{b.text}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Experience tab content */}
                  {activeTab === 'experience' && tabContent.experience.timeline && (
                    <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
                      {tabContent.experience.timeline.map((item: any, i: number) => (
                        <div key={i} className="relative pl-10 group">
                          {/* Circle bullet index */}
                          <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-[#050510] border-2 border-[#00E5FF] group-hover:bg-[#00E5FF] transition-colors duration-300 shadow-[0_0_8px_rgba(0,229,255,0.4)]" />
                          
                          <div className="text-[10px] font-mono tracking-widest text-[#00E5FF] font-bold uppercase">
                            {item.period}
                          </div>
                          <h5 className="text-base font-display font-bold text-white mt-0.5">
                            {item.role}
                          </h5>
                          <div className="text-xs font-mono text-[#8B5CF6] mt-0.5 font-semibold">
                            {item.company}
                          </div>
                          <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Mission tab content */}
                  {activeTab === 'mission' && tabContent.mission.paragraphs && (
                    <div className="space-y-6">
                      {tabContent.mission.paragraphs.map((p, i) => (
                        <p key={i} className="text-sm text-gray-400 leading-relaxed">
                          {p}
                        </p>
                      ))}

                      {/* Mission grid details */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5">
                        {tabContent.mission.grids?.map((g, i) => (
                          <div key={i} className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col items-center text-center">
                            <div className="p-2 bg-slate-900/60 border border-white/10 rounded-xl mb-3">
                              {g.icon}
                            </div>
                            <div className="text-xs font-display font-bold text-white uppercase">{g.title}</div>
                            <p className="text-[10px] text-gray-500 mt-1 leading-normal">
                              {g.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>

              {/* Tech corner accents */}
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/10" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/10" />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
