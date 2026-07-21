import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings } from 'lucide-react';
import { portfolioData } from './data';
import { Achievement, Project, Skill, TimelineItem, SocialLink, Track } from './types';
import { syncDocument, syncCollection } from './lib/firebase';

// Components
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import GalaxyBackground from './components/GalaxyBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import MusicPlayer from './components/MusicPlayer';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Dynamic Portfolio States with Firestore subscriptions
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem('aarav_projects');
      return saved ? JSON.parse(saved) : portfolioData.projects;
    } catch {
      return portfolioData.projects;
    }
  });

  const [timeline, setTimeline] = useState<TimelineItem[]>(() => {
    try {
      const saved = localStorage.getItem('aarav_timeline');
      return saved ? JSON.parse(saved) : portfolioData.timeline;
    } catch {
      return portfolioData.timeline;
    }
  });

  const [skills, setSkills] = useState<Skill[]>(() => {
    try {
      const saved = localStorage.getItem('aarav_skills');
      return saved ? JSON.parse(saved) : portfolioData.skills;
    } catch {
      return portfolioData.skills;
    }
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    try {
      const saved = localStorage.getItem('aarav_achievements');
      return saved ? JSON.parse(saved) : portfolioData.achievements;
    } catch {
      return portfolioData.achievements;
    }
  });

  const [personalInfo, setPersonalInfo] = useState<any>(() => {
    try {
      const saved = localStorage.getItem('aarav_personalInfo');
      return saved ? JSON.parse(saved) : portfolioData.personalInfo;
    } catch {
      return portfolioData.personalInfo;
    }
  });

  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(() => {
    try {
      const saved = localStorage.getItem('aarav_socialLinks');
      return saved ? JSON.parse(saved) : portfolioData.socialLinks;
    } catch {
      return portfolioData.socialLinks;
    }
  });

  const [tracks, setTracks] = useState<Track[]>(() => {
    const defaultTracks = [
      {
        id: 'track-1',
        title: 'Neon Horizon',
        artist: 'Aarav Malik (Synthwave Mix)',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        duration: '6:12'
      },
      {
        id: 'track-2',
        title: 'Cyber Bloom',
        artist: 'Aarav Malik (Ambient Chill)',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        duration: '7:05'
      }
    ];
    try {
      const saved = localStorage.getItem('aarav_tracks');
      return saved ? JSON.parse(saved) : defaultTracks;
    } catch {
      return defaultTracks;
    }
  });

  const [services, setServices] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('aarav_services');
      return saved ? JSON.parse(saved) : portfolioData.services;
    } catch {
      return portfolioData.services;
    }
  });

  const [testimonials, setTestimonials] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('aarav_testimonials');
      return saved ? JSON.parse(saved) : portfolioData.testimonials;
    } catch {
      return portfolioData.testimonials;
    }
  });

  const [themeSettings, setThemeSettings] = useState<any>(() => {
    const defaultTheme = {
      themeName: 'Cyber Cyan',
      primaryColor: '#00E5FF',
      secondaryColor: '#8B5CF6',
      accentColor: '#FF3CAC',
      background: '#03030c'
    };
    try {
      const saved = localStorage.getItem('aarav_theme_settings');
      return saved ? JSON.parse(saved) : defaultTheme;
    } catch {
      return defaultTheme;
    }
  });

  // Page sections visibility
  const [visibleSections, setVisibleSections] = useState(() => {
    const defaultVisibleSections = {
      hero: true,
      about: true,
      skills: true,
      services: true,
      projects: true,
      testimonials: true,
      timeline: true,
      achievements: true,
      contact: true,
      musicPlayer: true
    };
    try {
      const saved = localStorage.getItem('aarav_visible_sections');
      return saved ? JSON.parse(saved) : defaultVisibleSections;
    } catch {
      return defaultVisibleSections;
    }
  });

  // Initialize data on mount using Firebase Firestore subscriptions
  useEffect(() => {
    const defaultTracks = [
      {
        id: 'track-1',
        title: 'Neon Horizon',
        artist: 'Aarav Malik (Synthwave Mix)',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        duration: '6:12'
      },
      {
        id: 'track-2',
        title: 'Cyber Bloom',
        artist: 'Aarav Malik (Ambient Chill)',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        duration: '7:05'
      }
    ];

    const getInitialSeedingData = () => {
      let pi = portfolioData.personalInfo;
      let vs = { hero: true, about: true, skills: true, services: true, projects: true, testimonials: true, timeline: true, achievements: true, contact: true, musicPlayer: true };
      let sl = portfolioData.socialLinks;
      let pr = portfolioData.projects;
      let tl = portfolioData.timeline;
      let sk = portfolioData.skills;
      let ac = portfolioData.achievements;
      let tr = defaultTracks;
      let svc = portfolioData.services;
      let tst = portfolioData.testimonials;

      try {
        const savedPi = localStorage.getItem('aarav_personalInfo');
        if (savedPi) pi = JSON.parse(savedPi);
        
        const savedVs = localStorage.getItem('aarav_visible_sections');
        if (savedVs) vs = JSON.parse(savedVs);

        const savedSl = localStorage.getItem('aarav_socialLinks');
        if (savedSl) sl = JSON.parse(savedSl);

        const savedPr = localStorage.getItem('aarav_projects');
        if (savedPr) pr = JSON.parse(savedPr);

        const savedTl = localStorage.getItem('aarav_timeline');
        if (savedTl) tl = JSON.parse(savedTl);

        const savedSk = localStorage.getItem('aarav_skills');
        if (savedSk) sk = JSON.parse(savedSk);

        const savedAc = localStorage.getItem('aarav_achievements');
        if (savedAc) ac = JSON.parse(savedAc);

        const savedTr = localStorage.getItem('aarav_tracks');
        if (savedTr) tr = JSON.parse(savedTr);

        const savedSvc = localStorage.getItem('aarav_services');
        if (savedSvc) svc = JSON.parse(savedSvc);

        const savedTst = localStorage.getItem('aarav_testimonials');
        if (savedTst) tst = JSON.parse(savedTst);
      } catch (e) {
        console.error('Error loading initial values for Firestore seeding', e);
      }

      return { pi, vs, sl, pr, tl, sk, ac, tr, svc, tst };
    };

    const initial = getInitialSeedingData();

    // 1. Sync personalInfo
    const unsubPersonalInfo = syncDocument('portfolio', 'personal_info', initial.pi, (data) => {
      if (data) {
        setPersonalInfo(data);
        localStorage.setItem('aarav_personalInfo', JSON.stringify(data));
      }
    });

    // 2. Sync visibleSections
    const unsubVisibleSections = syncDocument('portfolio', 'visible_sections', initial.vs, (data) => {
      if (data) {
        setVisibleSections(data);
        localStorage.setItem('aarav_visible_sections', JSON.stringify(data));
      }
    });

    // 3. Sync socialLinks
    const unsubSocialLinks = syncDocument('portfolio', 'social_links', { list: initial.sl }, (data) => {
      if (data && data.list) {
        setSocialLinks(data.list);
        localStorage.setItem('aarav_socialLinks', JSON.stringify(data.list));
      }
    });

    // 4. Sync projects
    const unsubProjects = syncCollection('projects', initial.pr, (data) => {
      if (data) {
        setProjects(data);
        localStorage.setItem('aarav_projects', JSON.stringify(data));
      }
    });

    // 5. Sync timeline
    const unsubTimeline = syncCollection('timeline', initial.tl, (data) => {
      if (data) {
        setTimeline(data);
        localStorage.setItem('aarav_timeline', JSON.stringify(data));
      }
    });

    // 6. Sync skills
    const unsubSkills = syncCollection('skills', initial.sk, (data) => {
      if (data) {
        setSkills(data);
        localStorage.setItem('aarav_skills', JSON.stringify(data));
      }
    });

    // 7. Sync achievements
    const unsubAchievements = syncCollection('achievements', initial.ac, (data) => {
      if (data) {
        setAchievements(data);
        localStorage.setItem('aarav_achievements', JSON.stringify(data));
      }
    });

    // 8. Sync tracks
    const unsubTracks = syncCollection('tracks', initial.tr, (data) => {
      if (data) {
        setTracks(data);
        localStorage.setItem('aarav_tracks', JSON.stringify(data));
      }
    });

    // 9. Sync services
    const unsubServices = syncCollection('services', initial.svc, (data) => {
      if (data) {
        setServices(data);
        localStorage.setItem('aarav_services', JSON.stringify(data));
      }
    });

    // 10. Sync testimonials
    const unsubTestimonials = syncCollection('testimonials', initial.tst, (data) => {
      if (data) {
        setTestimonials(data);
        localStorage.setItem('aarav_testimonials', JSON.stringify(data));
      }
    });

    // 11. Sync theme settings
    const defaultTheme = {
      themeName: 'Cyber Cyan',
      primaryColor: '#00E5FF',
      secondaryColor: '#8B5CF6',
      accentColor: '#FF3CAC',
      background: '#03030c'
    };
    const unsubThemeSettings = syncDocument('portfolio', 'theme_settings', defaultTheme, (data) => {
      if (data) {
        setThemeSettings(data);
        localStorage.setItem('aarav_theme_settings', JSON.stringify(data));
      }
    });

    // Cleanup subscriptions on unmount
    return () => {
      unsubPersonalInfo();
      unsubVisibleSections();
      unsubSocialLinks();
      unsubProjects();
      unsubTimeline();
      unsubSkills();
      unsubAchievements();
      unsubTracks();
      unsubServices();
      unsubTestimonials();
      unsubThemeSettings();
    };
  }, []);

  const pColor = themeSettings?.primaryColor || '#00E5FF';
  const sColor = themeSettings?.secondaryColor || '#8B5CF6';
  const aColor = themeSettings?.accentColor || '#FF3CAC';
  const bColor = themeSettings?.background || '#03030c';

  return (
    <>
      {/* Dynamic Style Injection for live multi-device Theme CMS syncing */}
      <style>{`
        :root {
          --primary: ${pColor};
          --secondary: ${sColor};
          --accent: ${aColor};
          --background: ${bColor};
        }
        
        body {
          background-color: ${bColor} !important;
        }

        /* Override hardcoded cyan text and backgrounds dynamically */
        .text-\[\#00E5FF\] { color: ${pColor} !important; }
        .text-\[\#8B5CF6\] { color: ${sColor} !important; }
        .text-\[\#FF3CAC\] { color: ${aColor} !important; }
        
        .bg-\[\#03030c\] { background-color: ${bColor} !important; }
        .bg-\[\#070718\]\/90 { background-color: ${bColor}ee !important; }
        .bg-slate-950\/80 { background-color: ${bColor}cc !important; }
        .bg-slate-950\/70 { background-color: ${bColor}b3 !important; }
        
        .bg-\[\#00E5FF\] { background-color: ${pColor} !important; }
        .bg-\[\#8B5CF6\] { background-color: ${sColor} !important; }
        
        .border-\[\#00E5FF\] { border-color: ${pColor} !important; }
        .border-\[\#8B5CF6\] { border-color: ${sColor} !important; }
        .border-\[\#00E5FF\]\/30 { border-color: ${pColor}4d !important; }
        .border-\[\#00E5FF\]\/40 { border-color: ${pColor}66 !important; }
        .border-\[\#00E5FF\]\/35 { border-color: ${pColor}59 !important; }
        .border-\[\#00E5FF\]\/50 { border-color: ${pColor}80 !important; }
        
        .from-\[\#00E5FF\] { --tw-gradient-from: ${pColor} !important; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(0, 229, 255, 0)) !important; }
        .to-\[\#8B5CF6\] { --tw-gradient-to: ${sColor} !important; }
        .via-\[\#8B5CF6\] { --tw-gradient-to: ${sColor} !important; --tw-gradient-stops: var(--tw-gradient-from), ${sColor}, var(--tw-gradient-to, rgba(139, 92, 246, 0)) !important; }
        .from-\[\#8B5CF6\] { --tw-gradient-from: ${sColor} !important; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(139, 92, 246, 0)) !important; }
        .to-\[\#FF3CAC\] { --tw-gradient-to: ${aColor} !important; }
        .to-\[\#00E5FF\] { --tw-gradient-to: ${pColor} !important; }
        .via-\[\#FF3CAC\] { --tw-gradient-stops: var(--tw-gradient-from), ${aColor}, var(--tw-gradient-to, rgba(255, 60, 172, 0)) !important; }
        
        /* Scrollbar override */
        ::-webkit-scrollbar-track { background: ${bColor} !important; }
        ::-webkit-scrollbar-thumb { background: ${sColor}33 !important; }
        ::-webkit-scrollbar-thumb:hover { background: ${pColor} !important; }
        
        /* Glowing classes */
        .text-glow-cyan { text-shadow: 0 0 10px ${pColor}80 !important; }
        .text-glow-purple { text-shadow: 0 0 10px ${sColor}80 !important; }
        .border-glow-cyan { box-shadow: 0 0 15px ${pColor}40 !important; }
      `}</style>

      {/* Loading Sequence */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader 
            logoUrl={personalInfo.logoUrl || personalInfo.avatarUrl} 
            onComplete={() => setIsLoading(false)} 
          />
        )}
      </AnimatePresence>

      {/* Main Experience */}
      <div className="relative min-h-screen text-slate-100 bg-[#03030c] selection:bg-[#00E5FF]/20 selection:text-[#00E5FF]">
        {/* Custom cursor (Hidden on touch devices) */}
        <CustomCursor />

        {/* Continuous 3D Galaxy Canvas */}
        <GalaxyBackground />

        {/* Global Nav Bar */}
        <Navbar personalInfo={personalInfo} />

        {/* Main Content Sections with instant rendering */}
        <motion.main
          initial={{ opacity: 1 }}
          className="relative z-10 w-full"
        >
          {visibleSections.hero && <Hero personalInfo={personalInfo} />}
          {visibleSections.about && <About personalInfo={personalInfo} />}
          {visibleSections.skills && <Skills skills={skills} personalInfo={personalInfo} />}
          {visibleSections.services && <Services services={services} />}
          {visibleSections.projects && <Projects projects={projects} />}
          {visibleSections.testimonials && <Testimonials testimonials={testimonials} />}
          {visibleSections.timeline && <Timeline items={timeline} />}
          {visibleSections.achievements && <Achievements achievements={achievements} />}
          {visibleSections.contact && <Contact />}
          <Footer socialLinks={socialLinks} personalInfo={personalInfo} onOpenAdmin={() => setIsAdminOpen(true)} />
        </motion.main>

        {/* Interactive floating music player deck */}
        {!isLoading && visibleSections.musicPlayer && <MusicPlayer tracks={tracks} setTracks={setTracks} />}

        {/* Hidden System Admin Panel Overlay */}
        <AnimatePresence>
          {isAdminOpen && (
            <AdminPanel
              onClose={() => setIsAdminOpen(false)}
              projects={projects}
              setProjects={setProjects}
              timeline={timeline}
              setTimeline={setTimeline}
              skills={skills}
              setSkills={setSkills}
              achievements={achievements}
              setAchievements={setAchievements}
              personalInfo={personalInfo}
              setPersonalInfo={setPersonalInfo}
              socialLinks={socialLinks}
              setSocialLinks={setSocialLinks}
              tracks={tracks}
              setTracks={setTracks}
              visibleSections={visibleSections}
              setVisibleSections={setVisibleSections}
              services={services}
              setServices={setServices}
              testimonials={testimonials}
              setTestimonials={setTestimonials}
              theme={themeSettings}
              setTheme={setThemeSettings}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
