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

  // Dynamic Portfolio States with Firestore subscriptions
  const [projects, setProjects] = useState<Project[]>([]);
  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [personalInfo, setPersonalInfo] = useState<any>(portfolioData.personalInfo);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(portfolioData.socialLinks);
  const [tracks, setTracks] = useState<Track[]>([]);

  // Page sections visibility
  const [visibleSections, setVisibleSections] = useState({
    hero: true,
    about: true,
    skills: true,
    projects: true,
    timeline: true,
    achievements: true,
    contact: true,
    musicPlayer: true
  });

  // Initialize data on mount using Firebase Firestore subscriptions
  useEffect(() => {
    // 1. Sync personalInfo
    const unsubPersonalInfo = syncDocument('portfolio', 'personal_info', portfolioData.personalInfo, (data) => {
      setPersonalInfo(data);
    });

    // 2. Sync visibleSections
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
    const unsubVisibleSections = syncDocument('portfolio', 'visible_sections', defaultVisibleSections, (data) => {
      setVisibleSections(data);
    });

    // 3. Sync socialLinks
    const unsubSocialLinks = syncDocument('portfolio', 'social_links', { list: portfolioData.socialLinks }, (data) => {
      if (data && data.list) {
        setSocialLinks(data.list);
      }
    });

    // 4. Sync projects
    const unsubProjects = syncCollection('projects', portfolioData.projects, (data) => {
      setProjects(data);
    });

    // 5. Sync timeline
    const unsubTimeline = syncCollection('timeline', portfolioData.timeline, (data) => {
      setTimeline(data);
    });

    // 6. Sync skills
    const unsubSkills = syncCollection('skills', portfolioData.skills, (data) => {
      setSkills(data);
    });

    // 7. Sync achievements
    const unsubAchievements = syncCollection('achievements', portfolioData.achievements, (data) => {
      setAchievements(data);
    });

    // 8. Sync tracks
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
    const unsubTracks = syncCollection('tracks', defaultTracks, (data) => {
      setTracks(data);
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
