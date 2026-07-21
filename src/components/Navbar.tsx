import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'motion/react';
import { FileText, Menu, X, Music } from 'lucide-react';
import { portfolioData } from '../data';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Timeline', id: 'timeline' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar({ personalInfo }: { personalInfo?: any }) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observers = navItems.map((item) => {
      const element = document.getElementById(item.id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(item.id);
          }
        },
        {
          rootMargin: '-30% 0px -60% 0px',
          threshold: 0,
        }
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.element);
      });
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#8B5CF6] via-[#00E5FF] to-[#FF3CAC] origin-left z-50 shadow-[0_0_8px_rgba(0,229,255,0.8)]"
        style={{ scaleX: scrollYProgress }}
      />

      <header
        className={`fixed top-4 left-0 right-0 z-40 transition-all duration-300 px-4 md:px-8 ${
          scrolled ? 'top-2' : 'top-4'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 select-none font-bold text-xl tracking-wider cursor-pointer font-display z-50 text-white bg-transparent border-none outline-none"
          >
            <div className="relative w-11 h-11 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(139,92,246,0.15)] group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl -z-10 blur-sm scale-110" />
              {personalInfo?.logoUrl ? (
                <img
                  src={personalInfo.logoUrl}
                  alt="Aarav Malik Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <span className="bg-gradient-to-r from-white via-cyan-100 to-[#00E5FF] bg-clip-text text-transparent">AM</span>
              )}
            </div>
          </motion.button>

          <nav className="hidden md:flex items-center gap-1.5 px-2 py-1.5 bg-[#0a0a1a]/65 backdrop-blur-xl border border-white/5 rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-xs font-medium tracking-wider font-sans uppercase transition-colors duration-300 select-none cursor-pointer border-none bg-transparent outline-none ${
                  activeSection === item.id ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full -z-10 shadow-[inset_0_1px_3px_rgba(255,255,255,0.05),0_0_10px_rgba(139,92,246,0.15)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => {
                const event = new Event('toggle-portfolio-music');
                window.dispatchEvent(event);
              }}
              className="px-4 py-2.5 bg-[#0a0a20]/80 border border-white/10 hover:border-[#00E5FF]/40 rounded-xl text-gray-400 hover:text-[#00E5FF] cursor-pointer transition-colors outline-none flex items-center justify-center gap-1.5"
              title="Toggle Cyber Audio Deck"
            >
              <Music className="w-3.5 h-3.5" />
              <span className="text-[10px] font-mono uppercase tracking-wider font-bold">Music Deck</span>
            </button>

              <motion.a
                href={personalInfo?.resumeUrl || '#'}
                target={personalInfo?.resumeUrl && personalInfo?.resumeUrl !== '#' ? '_blank' : undefined}
                rel="noopener noreferrer"
                download={personalInfo?.resumeUrl?.startsWith('data:') ? (personalInfo.resumeUrl.includes('pdf') ? 'Aarav_Malik_Resume.pdf' : personalInfo.resumeUrl.includes('image') ? 'Aarav_Malik_Resume.png' : 'Aarav_Malik_Resume.docx') : undefined}
              className="magnetic-btn flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#8B5CF6] to-[#00BFFF] hover:from-[#9f7cf8] hover:to-[#1ac9ff] text-white font-sans text-xs uppercase tracking-wider font-bold rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_25px_rgba(0,229,255,0.45)] transition-all duration-300 border border-white/10"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </motion.a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-11 h-11 bg-slate-900/80 border border-white/10 rounded-xl text-white hover:text-[#00E5FF] transition-colors cursor-pointer z-50 outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 animate-pulse" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-30 bg-[#050512]/98 backdrop-blur-2xl flex flex-col justify-center px-8"
          >
            <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#8B5CF6]/10 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#00E5FF]/10 blur-[120px] pointer-events-none" />

            <nav className="flex flex-col gap-6 select-none max-w-md mx-auto w-full">
              <span className="text-[10px] font-mono tracking-[0.3em] text-[#00E5FF] uppercase border-b border-white/10 pb-4 mb-2">
                NAVIGATE CINEMATIC WEB
              </span>
              
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  className="group flex items-center justify-between text-left py-2 cursor-pointer border-none bg-transparent outline-none"
                >
                  <span className={`text-3xl font-display font-medium tracking-tight transition-colors duration-300 ${
                    activeSection === item.id ? 'text-[#00E5FF]' : 'text-white/80 group-hover:text-white'
                  }`}>
                    {item.label}
                  </span>
                  
                  <motion.span 
                    className="text-xs font-mono text-white/30 group-hover:text-[#8B5CF6] transition-colors font-bold"
                    whileHover={{ x: 5 }}
                  >
                    →
                  </motion.span>
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navItems.length * 0.08, duration: 0.4 }}
                className="mt-8 pt-6 border-t border-white/10"
              >
                <a
                  href={personalInfo?.resumeUrl || '#'}
                  target={personalInfo?.resumeUrl && personalInfo?.resumeUrl !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  download={personalInfo?.resumeUrl?.startsWith('data:') ? (personalInfo.resumeUrl.includes('pdf') ? 'Aarav_Malik_Resume.pdf' : personalInfo.resumeUrl.includes('image') ? 'Aarav_Malik_Resume.png' : 'Aarav_Malik_Resume.docx') : undefined}
                  className="flex items-center justify-center gap-3 w-full py-4 bg-gradient-to-r from-[#8B5CF6] to-[#00BFFF] text-white font-sans text-sm uppercase tracking-wider font-bold rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
