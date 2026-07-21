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
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import MusicPlayer from './components/MusicPlayer';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Dynamic Portfolio States with Firestore subscriptions (initializing from localStorage if available)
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

  // Page sections visibility
  const [visibleSections, setVisibleSections] = useState(() => {
    const defaultVisibleSections = {
      hero: true,
      about: true,
      skills: true,
      projects: true,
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

    // Get initial seeding data from state/localStorage to prevent resetting Firestore to defaults
    const getInitialSeedingData = () => {
      let pi = portfolioData.personalInfo;
      let vs = { hero: true, about: true, skills: true, projects: true, timeline: true, achievements: true, contact: true, musicPlayer: true };
      let sl = portfolioData.socialLinks;
      let pr = portfolioData.projects;
      let tl = portfolioData.timeline;
      let sk = portfolioData.skills;
      let ac = portfolioData.achievements;
      let tr = defaultTracks;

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
      } catch (e) {
        console.error('Error loading initial values for Firestore seeding', e);
      }

      return { pi, vs, sl, pr, tl, sk, ac, tr };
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
    };
  }, []);

  return (
    <>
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
          {visibleSections.projects && <Projects projects={projects} />}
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
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
