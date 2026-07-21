import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Database, Eye, EyeOff, Lock, Plus, Save, Trash2, X, User, Globe, Mail, MessageSquare, Image as ImageIcon, FileText, CheckCircle, AlertCircle, Music, Download, Palette, ShieldCheck } from 'lucide-react';
import { Achievement, Project, Skill, TimelineItem, SocialLink, Track, Service, Testimonial, ThemeSettings } from '../types';
import { saveDocument, saveCollectionItem, deleteCollectionItem, syncCollection, uploadFileToStorage, auth } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, signInWithEmailAndPassword } from 'firebase/auth';

interface AdminPanelProps {
  onClose: () => void;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  timeline: TimelineItem[];
  setTimeline: React.Dispatch<React.SetStateAction<TimelineItem[]>>;
  skills: Skill[];
  setSkills: React.Dispatch<React.SetStateAction<Skill[]>>;
  achievements: Achievement[];
  setAchievements: React.Dispatch<React.SetStateAction<Achievement[]>>;
  personalInfo: any;
  setPersonalInfo: React.Dispatch<React.SetStateAction<any>>;
  socialLinks: SocialLink[];
  setSocialLinks: React.Dispatch<React.SetStateAction<SocialLink[]>>;
  tracks: Track[];
  setTracks: React.Dispatch<React.SetStateAction<Track[]>>;
  visibleSections: any;
  setVisibleSections: React.Dispatch<React.SetStateAction<any>>;
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  theme: any;
  setTheme: React.Dispatch<React.SetStateAction<any>>;
}

export default function AdminPanel({
  onClose,
  projects,
  setProjects,
  timeline,
  setTimeline,
  skills,
  setSkills,
  achievements,
  setAchievements,
  personalInfo,
  setPersonalInfo,
  socialLinks,
  setSocialLinks,
  tracks,
  setTracks,
  visibleSections,
  setVisibleSections,
  services,
  setServices,
  testimonials,
  setTestimonials,
  theme,
  setTheme,
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const [activeTab, setActiveTab] = useState<'projects' | 'timeline' | 'skills' | 'achievements' | 'services' | 'testimonials' | 'theme_settings' | 'profile' | 'socials' | 'messages' | 'about_matrix' | 'music' | 'sections'>('projects');
  const [isUploading, setIsUploading] = useState(false);

  // Services, Testimonials, and Theme Settings states
  const [serviceForm, setServiceForm] = useState<Partial<Service>>({
    id: '',
    title: '',
    description: '',
    iconName: 'Brain'
  });

  const [testimonialForm, setTestimonialForm] = useState<Partial<Testimonial>>({
    id: '',
    name: '',
    role: '',
    company: '',
    content: '',
    avatarUrl: ''
  });

  const [themeForm, setThemeForm] = useState({
    primaryColor: theme?.primaryColor || '#00E5FF',
    secondaryColor: theme?.secondaryColor || '#8B5CF6',
    accentColor: theme?.accentColor || '#FF3CAC',
    background: theme?.background || '#03030c',
    themeName: theme?.themeName || 'Cyber Cyan'
  });

  useEffect(() => {
    if (theme) {
      setThemeForm({
        primaryColor: theme.primaryColor || '#00E5FF',
        secondaryColor: theme.secondaryColor || '#8B5CF6',
        accentColor: theme.accentColor || '#FF3CAC',
        background: theme.background || '#03030c',
        themeName: theme.themeName || 'Cyber Cyan'
      });
    }
  }, [theme]);

  // Firebase auth state subscription
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        const adminEmail = 'schollerbites@gmail.com';
        const isUserAdmin = currentUser.email === adminEmail || currentUser.email === 'admin@aaravmalik.com' || currentUser.email === 'aarav@adminportfolio';
        if (isUserAdmin) {
          setIsAuthenticated(true);
          setErrorMsg('');
        } else {
          setIsAuthenticated(false);
          setErrorMsg('ACCESS DENIED: ' + currentUser.email + ' IS NOT AN AUTHORIZED PORTFOLIO ADMIN.');
        }
      } else {
        setIsAuthenticated(false);
      }
    });
    return unsubscribe;
  }, []);

  // Track Form State
  const [trackForm, setTrackForm] = useState<Partial<Track>>({
    title: '',
    artist: '',
    url: '',
    duration: '3:00'
  });

  // Load messages from Firestore real-time listener
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const unsub = syncCollection<any>('messages', [], (data) => {
      const sorted = [...data].sort((a, b) => {
        const timeA = a.timestamp ? new Date(a.timestamp).getTime() : 0;
        const timeB = b.timestamp ? new Date(b.timestamp).getTime() : 0;
        return timeB - timeA;
      });
      setMessages(sorted);
    });
    return unsub;
  }, []);

  // Form states
  const [projectForm, setProjectForm] = useState<Partial<Project>>({
    id: '',
    title: '',
    description: '',
    category: 'AI',
    tags: [],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    liveUrl: '',
    audioUrl: '',
    isFeatured: false,
    isLive: true,
  });

  const [timelineForm, setTimelineForm] = useState<Partial<TimelineItem>>({
    id: '',
    year: '2025',
    category: 'Project',
    title: '',
    subtitle: '',
    description: '',
    iconName: 'Code',
  });

  const [skillForm, setSkillForm] = useState<Partial<Skill>>({
    name: '',
    category: 'Web',
    level: 80,
    iconName: 'React',
  });

  const [achievementForm, setAchievementForm] = useState<Partial<Achievement>>({
    id: '',
    title: '',
    category: 'Award',
    issuer: '',
    year: '2024',
    description: '',
    iconName: 'Trophy',
  });

  // Profile State Form
  const [profileForm, setProfileForm] = useState({
    name: personalInfo?.name || 'Aarav Malik',
    title: personalInfo?.title || 'Creative Technologist',
    subtitle: personalInfo?.subtitle || 'AI SPECIALIST // AUDIO DESIGNER',
    bio: personalInfo?.bio || 'Crafting premium high-fidelity web experiences...',
    avatarUrl: personalInfo?.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300',
    location: personalInfo?.location || 'New Delhi, India',
    email: personalInfo?.email || 'demo001pi@gmail.com',
    currentFocus: personalInfo?.currentFocus || 'Web3 & Generative AI',
    interests: personalInfo?.interests || 'Audio Design, Cyber Art',
    resumeUrl: personalInfo?.resumeUrl || '#',
    resumeFileName: personalInfo?.resumeFileName || '',
    logoUrl: personalInfo?.logoUrl || '',
    statsProjectsValue: personalInfo?.stats?.find((s: any) => s.label.toLowerCase().includes('project'))?.value || '12',
    statsExperienceValue: personalInfo?.stats?.find((s: any) => s.label.toLowerCase().includes('exp') || s.label.toLowerCase().includes('year'))?.value || '3',
    statsTracksValue: personalInfo?.stats?.find((s: any) => s.label.toLowerCase().includes('track'))?.value || '8',
    statsAutomationsValue: personalInfo?.stats?.find((s: any) => s.label.toLowerCase().includes('automat'))?.value || '45',
  });

  // Extensive form state for About Tabs & Radar Skill Matrix
  const [aboutMatrixForm, setAboutMatrixForm] = useState({
    aboutStoryTitle: personalInfo?.aboutStoryTitle || 'A Creative Engineering Odyssey',
    aboutStoryParagraph1: personalInfo?.aboutStoryParagraph1 || 'I began my technology exploration in 2021, fascinated by the intersection of pure logic and visual design. What started as simple script writing soon transformed into a deep passion for full-stack engineering and generative AI integration.',
    aboutStoryParagraph2: personalInfo?.aboutStoryParagraph2 || 'Over the past years, I have collaborated with creators, founders, and cross-functional teams to build custom web applications, SaaS platforms, and automated developer pipelines.',
    aboutStoryParagraph3: personalInfo?.aboutStoryParagraph3 || 'I view code not merely as static instructions, but as a living canvas. Each margin, font size, and dynamic interaction is carefully configured to evoke a sense of professional ease and cinematic wonder.',
    aboutStoryBullet1Label: personalInfo?.aboutStoryBullet1Label || 'Creative Tech Spec',
    aboutStoryBullet1Text: personalInfo?.aboutStoryBullet1Text || 'Blurring boundaries of logic and art',
    aboutStoryBullet2Label: personalInfo?.aboutStoryBullet2Label || 'Pixel Perfectionist',
    aboutStoryBullet2Text: personalInfo?.aboutStoryBullet2Text || 'Strictest compliance to layout specs',
    aboutStoryBullet3Label: personalInfo?.aboutStoryBullet3Label || 'Future Obsessed',
    aboutStoryBullet3Text: personalInfo?.aboutStoryBullet3Text || 'Leveraging AI nodes to build faster',

    aboutExperienceTitle: personalInfo?.aboutExperienceTitle || 'Interactive Career Landmarks',
    aboutExperiencePeriod1: personalInfo?.aboutExperienceTimeline?.[0]?.period || '2023 - PRESENT',
    aboutExperienceRole1: personalInfo?.aboutExperienceTimeline?.[0]?.role || 'Freelance Creative Developer',
    aboutExperienceCompany1: personalInfo?.aboutExperienceTimeline?.[0]?.company || 'Global Innovators & Startups',
    aboutExperienceDesc1: personalInfo?.aboutExperienceTimeline?.[0]?.desc || 'Architecting fully-custom web interfaces, fluid user journeys, and custom database modules with 100% responsive accuracy.',
    aboutExperiencePeriod2: personalInfo?.aboutExperienceTimeline?.[1]?.period || '2022 - 2023',
    aboutExperienceRole2: personalInfo?.aboutExperienceTimeline?.[1]?.role || 'Full-Stack Software Engineer Contributor',
    aboutExperienceCompany2: personalInfo?.aboutExperienceTimeline?.[1]?.company || 'Aesthetic Web Labs',
    aboutExperienceDesc2: personalInfo?.aboutExperienceTimeline?.[1]?.desc || 'Collaborated on open-source npm UI extensions and built optimized web tools leveraging next-gen build pipelines.',

    aboutMissionTitle: personalInfo?.aboutMissionTitle || 'Core Philosophy & Professional Mission',
    aboutMissionParagraph1: personalInfo?.aboutMissionParagraph1 || "To build digital tools that don't just perform tasks, but inspire users. I believe the future of software lies in high-fidelity interfaces coupled with intelligent background services.",
    aboutMissionParagraph2: personalInfo?.aboutMissionParagraph2 || "My architectural target is to combine the robustness of modern web paradigms (React, Node, TypeScript) with the speed of serverless and AI-powered edge compute layers.",
    aboutMissionGrid1Title: personalInfo?.aboutMissionGrid1Title || 'Durable Integrity',
    aboutMissionGrid1Desc: personalInfo?.aboutMissionGrid1Desc || 'Constructing robust schema structures and strict clean code standards.',
    aboutMissionGrid2Title: personalInfo?.aboutMissionGrid2Title || 'Aesthetic Vision',
    aboutMissionGrid2Desc: personalInfo?.aboutMissionGrid2Desc || 'Polished typography paired with meticulous motion and layouts.',
    aboutMissionGrid3Title: personalInfo?.aboutMissionGrid3Title || 'User Empathy',
    aboutMissionGrid3Desc: personalInfo?.aboutMissionGrid3Desc || 'Designing optimized experiences prioritizing accessibility and performance.',

    skillMatrixWeb: personalInfo?.skillMatrixWeb ?? 83,
    skillMatrixAIML: personalInfo?.skillMatrixAIML ?? 77,
    skillMatrixDesign: personalInfo?.skillMatrixDesign ?? 76,
    skillMatrixAutomation: personalInfo?.skillMatrixAutomation ?? 77,
    skillMatrixTools: personalInfo?.skillMatrixTools ?? 82,
    skillMatrixMusic: personalInfo?.skillMatrixMusic ?? 75,
  });

  // Sync profile & about forms when personalInfo updates
  useEffect(() => {
    if (personalInfo) {
      setProfileForm({
        name: personalInfo.name || '',
        title: personalInfo.title || '',
        subtitle: personalInfo.subtitle || '',
        bio: personalInfo.bio || '',
        avatarUrl: personalInfo.avatarUrl || '',
        location: personalInfo.location || '',
        email: personalInfo.email || '',
        currentFocus: personalInfo.currentFocus || '',
        interests: personalInfo.interests || '',
        resumeUrl: personalInfo.resumeUrl || '#',
        resumeFileName: personalInfo.resumeFileName || '',
        logoUrl: personalInfo.logoUrl || '',
        statsProjectsValue: personalInfo.stats?.find((s: any) => s.label.toLowerCase().includes('project'))?.value || '12',
        statsExperienceValue: personalInfo.stats?.find((s: any) => s.label.toLowerCase().includes('exp') || s.label.toLowerCase().includes('year'))?.value || '3',
        statsTracksValue: personalInfo.stats?.find((s: any) => s.label.toLowerCase().includes('track'))?.value || '8',
        statsAutomationsValue: personalInfo.stats?.find((s: any) => s.label.toLowerCase().includes('automat'))?.value || '45',
      });

      setAboutMatrixForm({
        aboutStoryTitle: personalInfo.aboutStoryTitle || 'A Creative Engineering Odyssey',
        aboutStoryParagraph1: personalInfo.aboutStoryParagraph1 || '',
        aboutStoryParagraph2: personalInfo.aboutStoryParagraph2 || '',
        aboutStoryParagraph3: personalInfo.aboutStoryParagraph3 || '',
        aboutStoryBullet1Label: personalInfo.aboutStoryBullet1Label || 'Creative Tech Spec',
        aboutStoryBullet1Text: personalInfo.aboutStoryBullet1Text || '',
        aboutStoryBullet2Label: personalInfo.aboutStoryBullet2Label || 'Pixel Perfectionist',
        aboutStoryBullet2Text: personalInfo.aboutStoryBullet2Text || '',
        aboutStoryBullet3Label: personalInfo.aboutStoryBullet3Label || 'Future Obsessed',
        aboutStoryBullet3Text: personalInfo.aboutStoryBullet3Text || '',

        aboutExperienceTitle: personalInfo.aboutExperienceTitle || 'Interactive Career Landmarks',
        aboutExperiencePeriod1: personalInfo.aboutExperienceTimeline?.[0]?.period || '2023 - PRESENT',
        aboutExperienceRole1: personalInfo.aboutExperienceTimeline?.[0]?.role || '',
        aboutExperienceCompany1: personalInfo.aboutExperienceTimeline?.[0]?.company || '',
        aboutExperienceDesc1: personalInfo.aboutExperienceTimeline?.[0]?.desc || '',
        aboutExperiencePeriod2: personalInfo.aboutExperienceTimeline?.[1]?.period || '2022 - 2023',
        aboutExperienceRole2: personalInfo.aboutExperienceTimeline?.[1]?.role || '',
        aboutExperienceCompany2: personalInfo.aboutExperienceTimeline?.[1]?.company || '',
        aboutExperienceDesc2: personalInfo.aboutExperienceTimeline?.[1]?.desc || '',

        aboutMissionTitle: personalInfo.aboutMissionTitle || 'Core Philosophy & Professional Mission',
        aboutMissionParagraph1: personalInfo.aboutMissionParagraph1 || '',
        aboutMissionParagraph2: personalInfo.aboutMissionParagraph2 || '',
        aboutMissionGrid1Title: personalInfo.aboutMissionGrid1Title || 'Durable Integrity',
        aboutMissionGrid1Desc: personalInfo.aboutMissionGrid1Desc || '',
        aboutMissionGrid2Title: personalInfo.aboutMissionGrid2Title || 'Aesthetic Vision',
        aboutMissionGrid2Desc: personalInfo.aboutMissionGrid2Desc || '',
        aboutMissionGrid3Title: personalInfo.aboutMissionGrid3Title || 'User Empathy',
        aboutMissionGrid3Desc: personalInfo.aboutMissionGrid3Desc || '',

        skillMatrixWeb: personalInfo.skillMatrixWeb ?? 83,
        skillMatrixAIML: personalInfo.skillMatrixAIML ?? 77,
        skillMatrixDesign: personalInfo.skillMatrixDesign ?? 76,
        skillMatrixAutomation: personalInfo.skillMatrixAutomation ?? 77,
        skillMatrixTools: personalInfo.skillMatrixTools ?? 82,
        skillMatrixMusic: personalInfo.skillMatrixMusic ?? 75,
      });
    }
  }, [personalInfo]);

  // Social State Form
  const [socialForm, setSocialForm] = useState<Partial<SocialLink>>({
    name: 'GitHub',
    url: '',
    color: '#00E5FF',
    glowColor: 'rgba(0, 229, 255, 0.45)',
  });

  const [inputTagString, setInputTagString] = useState('');

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    showToast('UPLOADING THUMBNAIL TO STORAGE...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'projects');
      setProjectForm((prev) => ({ ...prev, image: url }));
      showToast('THUMBNAIL DEPLOYED TO STORAGE.', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    showToast('UPLOADING AUDIO NODE TO STORAGE...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'audio');
      setProjectForm((prev) => ({ ...prev, audioUrl: url }));
      showToast('AUDIO NODE DEPLOYED.', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeliverableFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    showToast('UPLOADING PRODUCT DELIVERABLE...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'deliverables');
      setProjectForm((prev) => ({ 
        ...prev, 
        fileUrl: url,
        fileName: file.name
      }));
      showToast('DELIVERABLE DEPLOYED SUCCESSFULLY', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  // Profile Photo Upload Handlers
  const handleProfilePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    showToast('UPLOADING PROFILE PHOTO...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'profile');
      setProfileForm((prev) => ({ ...prev, avatarUrl: url }));
      showToast('PROFILE PHOTO DEPLOYED.', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Accept standard document types and images
    const fileNameLower = file.name.toLowerCase();
    const isPdf = file.type === 'application/pdf' || fileNameLower.endsWith('.pdf');
    const isDoc = file.type === 'application/msword' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || fileNameLower.endsWith('.doc') || fileNameLower.endsWith('.docx');
    const isText = file.type === 'text/plain' || fileNameLower.endsWith('.txt');
    const isImage = file.type.startsWith('image/') || fileNameLower.endsWith('.png') || fileNameLower.endsWith('.jpg') || fileNameLower.endsWith('.jpeg');

    if (!isPdf && !isDoc && !isText && !isImage) {
      showToast('PLEASE SELECT A VALID DOCUMENT FILE (.PDF, .DOC, .DOCX, .TXT, OR IMAGE).', 'error');
      return;
    }

    setIsUploading(true);
    showToast('UPLOADING RESUME NODE...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'documents');
      setProfileForm((prev) => ({ 
        ...prev, 
        resumeUrl: url,
        resumeFileName: file.name
      }));
      showToast('RESUME FILE DEPLOYED TO STORAGE.', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    showToast('UPLOADING LOGO...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'brand');
      setProfileForm((prev) => ({ ...prev, logoUrl: url }));
      showToast('LOGO DEPLOYED TO STORAGE.', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleTimelineLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    showToast('UPLOADING TIMELINE LOGO...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'timeline');
      setTimelineForm((prev) => ({ ...prev, logoUrl: url }));
      showToast('TIMELINE LOGO DEPLOYED.', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAchievementImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    showToast('UPLOADING ACHIEVEMENT IMAGE...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'achievements');
      setAchievementForm((prev) => ({ ...prev, imageUrl: url }));
      showToast('ACHIEVEMENT IMAGE DEPLOYED.', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveAboutMatrix = async (e: React.FormEvent) => {
    e.preventDefault();

    const updatedProfile = {
      ...personalInfo,
      aboutStoryTitle: aboutMatrixForm.aboutStoryTitle,
      aboutStoryParagraph1: aboutMatrixForm.aboutStoryParagraph1,
      aboutStoryParagraph2: aboutMatrixForm.aboutStoryParagraph2,
      aboutStoryParagraph3: aboutMatrixForm.aboutStoryParagraph3,
      aboutStoryBullet1Label: aboutMatrixForm.aboutStoryBullet1Label,
      aboutStoryBullet1Text: aboutMatrixForm.aboutStoryBullet1Text,
      aboutStoryBullet2Label: aboutMatrixForm.aboutStoryBullet2Label,
      aboutStoryBullet2Text: aboutMatrixForm.aboutStoryBullet2Text,
      aboutStoryBullet3Label: aboutMatrixForm.aboutStoryBullet3Label,
      aboutStoryBullet3Text: aboutMatrixForm.aboutStoryBullet3Text,

      aboutExperienceTitle: aboutMatrixForm.aboutExperienceTitle,
      aboutExperienceTimeline: [
        {
          period: aboutMatrixForm.aboutExperiencePeriod1,
          role: aboutMatrixForm.aboutExperienceRole1,
          company: aboutMatrixForm.aboutExperienceCompany1,
          desc: aboutMatrixForm.aboutExperienceDesc1,
        },
        {
          period: aboutMatrixForm.aboutExperiencePeriod2,
          role: aboutMatrixForm.aboutExperienceRole2,
          company: aboutMatrixForm.aboutExperienceCompany2,
          desc: aboutMatrixForm.aboutExperienceDesc2,
        }
      ],

      aboutMissionTitle: aboutMatrixForm.aboutMissionTitle,
      aboutMissionParagraph1: aboutMatrixForm.aboutMissionParagraph1,
      aboutMissionParagraph2: aboutMatrixForm.aboutMissionParagraph2,

      aboutMissionGrid1Title: aboutMatrixForm.aboutMissionGrid1Title,
      aboutMissionGrid1Desc: aboutMatrixForm.aboutMissionGrid1Desc,
      aboutMissionGrid2Title: aboutMatrixForm.aboutMissionGrid2Title,
      aboutMissionGrid2Desc: aboutMatrixForm.aboutMissionGrid2Desc,
      aboutMissionGrid3Title: aboutMatrixForm.aboutMissionGrid3Title,
      aboutMissionGrid3Desc: aboutMatrixForm.aboutMissionGrid3Desc,

      skillMatrixWeb: Number(aboutMatrixForm.skillMatrixWeb),
      skillMatrixAIML: Number(aboutMatrixForm.skillMatrixAIML),
      skillMatrixDesign: Number(aboutMatrixForm.skillMatrixDesign),
      skillMatrixAutomation: Number(aboutMatrixForm.skillMatrixAutomation),
      skillMatrixTools: Number(aboutMatrixForm.skillMatrixTools),
      skillMatrixMusic: Number(aboutMatrixForm.skillMatrixMusic),
    };

    try {
      await saveDocument('portfolio', 'personal_info', updatedProfile);
      setPersonalInfo(updatedProfile);
      localStorage.setItem('aarav_personalInfo', JSON.stringify(updatedProfile));
      showToast('ABOUT TAB & SKILLS MATRIX UPDATED!', 'success');
    } catch (err: any) {
      console.error('Error saving about matrix:', err);
      showToast(`SAVE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoadingAuth(true);
    setErrorMsg('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      showToast('ACCESS GRANTED. CREATIVE CONTROL ENGAGED.', 'success');
    } catch (err: any) {
      setErrorMsg('UNAUTHORIZED INTERACTION DETECTED. INVALID EMAIL OR ACCESS KEY.');
      showToast('HANDSHAKE AUTHENTICATION FAILED.', 'error');
    } finally {
      setIsLoadingAuth(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoadingAuth(true);
    setErrorMsg('');
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      showToast('GOOGLE AUTH HANDSHAKE COMPLETED.', 'success');
    } catch (err: any) {
      setErrorMsg(`GOOGLE AUTH FAILED: ${err.message || err}`);
      showToast('HANDSHAKE FAILED.', 'error');
    } finally {
      setIsLoadingAuth(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsAuthenticated(false);
      showToast('SESSION TERMINATED.', 'success');
    } catch (err: any) {
      showToast('LOGOUT FAILED.', 'error');
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description) return;

    const newProject: Project = {
      id: projectForm.id || `proj-${Date.now()}`,
      title: projectForm.title,
      description: projectForm.description,
      category: projectForm.category || 'Web',
      tags: inputTagString.split(',').map((t) => t.trim()).filter(Boolean),
      image: projectForm.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      liveUrl: projectForm.liveUrl || '',
      audioUrl: projectForm.audioUrl || '',
      isFeatured: !!projectForm.isFeatured,
      isLive: !!projectForm.isLive,
      fileUrl: projectForm.fileUrl || '',
      fileName: projectForm.fileName || '',
    };

    let updated;
    const isEditing = projects.some(p => p.id === newProject.id);
    if (isEditing) {
      updated = projects.map(p => p.id === newProject.id ? newProject : p);
    } else {
      updated = [newProject, ...projects];
    }
    
    try {
      await saveCollectionItem('projects', newProject);
      setProjects(updated);
      localStorage.setItem('aarav_projects', JSON.stringify(updated));
      showToast(isEditing ? 'PROJECT REPOSITORY UPDATED' : 'PROJECT REGISTERED SUCCESSFULLY', 'success');

      // Reset Form on success
      setProjectForm({
        id: '',
        title: '',
        description: '',
        category: 'AI',
        tags: [],
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
        liveUrl: '',
        audioUrl: '',
        isFeatured: false,
        isLive: true,
        fileUrl: '',
        fileName: '',
      });
      setInputTagString('');
    } catch (err: any) {
      console.error('Error adding/updating project:', err);
      showToast(`SYNC FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteProject = async (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    try {
      await deleteCollectionItem('projects', id);
      setProjects(updated);
      localStorage.setItem('aarav_projects', JSON.stringify(updated));
      showToast('PROJECT REMOVED SUCCESSFULLY', 'success');
    } catch (err: any) {
      console.error('Error deleting project:', err);
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleAddTimeline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!timelineForm.title || !timelineForm.description) return;

    const newEvent: TimelineItem = {
      id: timelineForm.id || `time-${Date.now()}`,
      year: timelineForm.year || '2025',
      category: timelineForm.category as any,
      title: timelineForm.title,
      subtitle: timelineForm.subtitle || '',
      description: timelineForm.description,
      iconName: timelineForm.iconName || 'Code',
      logoUrl: timelineForm.logoUrl,
    };

    let updated;
    const isEditing = timeline.some(t => t.id === newEvent.id);
    if (isEditing) {
      updated = timeline.map(t => t.id === newEvent.id ? newEvent : t);
    } else {
      updated = [newEvent, ...timeline];
    }
    
    try {
      await saveCollectionItem('timeline', newEvent);
      setTimeline(updated);
      localStorage.setItem('aarav_timeline', JSON.stringify(updated));
      showToast(isEditing ? 'TIMELINE NODE UPDATED' : 'TIMELINE NODE SYNCED', 'success');

      setTimelineForm({
        id: '',
        year: '2025',
        category: 'Project',
        title: '',
        subtitle: '',
        description: '',
        iconName: 'Code',
        logoUrl: '',
      });
    } catch (err: any) {
      console.error('Error adding/updating timeline:', err);
      showToast(`SYNC FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteTimeline = async (id: string) => {
    const updated = timeline.filter((t) => t.id !== id);
    try {
      await deleteCollectionItem('timeline', id);
      setTimeline(updated);
      localStorage.setItem('aarav_timeline', JSON.stringify(updated));
      showToast('TIMELINE NODE REMOVED', 'success');
    } catch (err: any) {
      console.error('Error deleting timeline node:', err);
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillForm.name) return;

    const newSkill: Skill = {
      name: skillForm.name,
      category: skillForm.category as any,
      level: Number(skillForm.level) || 80,
      iconName: skillForm.iconName || 'React',
    };

    const filtered = skills.filter((s) => s.name.toLowerCase() !== newSkill.name.toLowerCase());
    const updated = [newSkill, ...filtered];
    
    try {
      await saveCollectionItem('skills', { id: newSkill.name, ...newSkill });
      setSkills(updated);
      localStorage.setItem('aarav_skills', JSON.stringify(updated));
      showToast('SKILL REGISTRY SYNCHRONIZED', 'success');

      setSkillForm({
        name: '',
        category: 'Web',
        level: 80,
        iconName: 'React',
      });
    } catch (err: any) {
      console.error('Error adding skill:', err);
      showToast(`SYNC FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteSkill = async (name: string) => {
    const updated = skills.filter((s) => s.name !== name);
    try {
      await deleteCollectionItem('skills', name);
      setSkills(updated);
      localStorage.setItem('aarav_skills', JSON.stringify(updated));
      showToast('SKILL REGISTRY TRUNCATED', 'success');
    } catch (err: any) {
      console.error('Error deleting skill:', err);
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleAddAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!achievementForm.title || !achievementForm.description) return;

    const newAchievement: Achievement = {
      id: achievementForm.id || `ac-${Date.now()}`,
      title: achievementForm.title,
      category: achievementForm.category as any,
      issuer: achievementForm.issuer || '',
      year: achievementForm.year || '2024',
      description: achievementForm.description,
      iconName: achievementForm.iconName || 'Trophy',
      imageUrl: achievementForm.imageUrl,
      highlight: achievementForm.highlight,
    };

    let updated;
    const isEditing = achievements.some(a => a.id === newAchievement.id);
    if (isEditing) {
      updated = achievements.map(a => a.id === newAchievement.id ? newAchievement : a);
    } else {
      updated = [newAchievement, ...achievements];
    }
    
    try {
      await saveCollectionItem('achievements', newAchievement);
      setAchievements(updated);
      localStorage.setItem('aarav_achievements', JSON.stringify(updated));
      showToast(isEditing ? 'ACHIEVEMENT DATA UPDATED' : 'ACHIEVEMENT SAVED SUCCESSFULLY', 'success');

      setAchievementForm({
        id: '',
        title: '',
        category: 'Award',
        issuer: '',
        year: '2024',
        description: '',
        iconName: 'Trophy',
        imageUrl: '',
      });
    } catch (err: any) {
      console.error('Error adding/updating achievement:', err);
      showToast(`SYNC FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteAchievement = async (id: string) => {
    const updated = achievements.filter((a) => a.id !== id);
    try {
      await deleteCollectionItem('achievements', id);
      setAchievements(updated);
      localStorage.setItem('aarav_achievements', JSON.stringify(updated));
      showToast('ACHIEVEMENT TRUNCATED', 'success');
    } catch (err: any) {
      console.error('Error deleting achievement:', err);
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleTrackAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    showToast('UPLOADING AUDIO NODE...', 'success');
    try {
      const url = await uploadFileToStorage(file, 'tracks');
      setTrackForm((prev: Partial<Track>) => ({ ...prev, url }));
      showToast('AUDIO NODE DEPLOYED TO STORAGE SUCCESSFULLY.', 'success');
    } catch (err: any) {
      showToast(`UPLOAD FAILED: ${err.message || err}`, 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.title || !serviceForm.description) return;
    const item = {
      id: serviceForm.id || `svc-${Date.now()}`,
      title: serviceForm.title,
      description: serviceForm.description,
      iconName: serviceForm.iconName || 'Brain'
    };
    try {
      await saveCollectionItem('services', item);
      showToast('SERVICE DATA SYNCHRONIZED', 'success');
      setServiceForm({ id: '', title: '', description: '', iconName: 'Brain' });
    } catch (err: any) {
      showToast(`SAVE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteService = async (id: string) => {
    try {
      await deleteCollectionItem('services', id);
      showToast('SERVICE PURGED', 'success');
    } catch (err: any) {
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialForm.name || !testimonialForm.content) return;
    const item = {
      id: testimonialForm.id || `test-${Date.now()}`,
      name: testimonialForm.name,
      role: testimonialForm.role || '',
      company: testimonialForm.company || '',
      content: testimonialForm.content,
      avatarUrl: testimonialForm.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'
    };
    try {
      await saveCollectionItem('testimonials', item);
      showToast('TESTIMONIAL SYNCHRONIZED', 'success');
      setTestimonialForm({ id: '', name: '', role: '', company: '', content: '', avatarUrl: '' });
    } catch (err: any) {
      showToast(`SAVE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    try {
      await deleteCollectionItem('testimonials', id);
      showToast('TESTIMONIAL PURGED', 'success');
    } catch (err: any) {
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleSaveThemeSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveDocument('portfolio', 'theme_settings', themeForm);
      showToast('THEME SETTINGS SAVED & APPLIED!', 'success');
    } catch (err: any) {
      showToast(`SAVE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleAddTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackForm.title || !trackForm.url) return;

    const newTrack: Track = {
      id: trackForm.id || `track-${Date.now()}`,
      title: trackForm.title || 'Untitled Node',
      artist: trackForm.artist || 'Aarav Malik',
      url: trackForm.url,
      duration: trackForm.duration || '3:00',
    };

    let updated;
    const isEditing = tracks.some(t => t.id === newTrack.id);
    if (isEditing) {
      updated = tracks.map(t => t.id === newTrack.id ? newTrack : t);
    } else {
      updated = [...tracks, newTrack];
    }

    try {
      await saveCollectionItem('tracks', newTrack);
      setTracks(updated);
      localStorage.setItem('aarav_tracks', JSON.stringify(updated));
      showToast(isEditing ? 'TRACK METADATA UPDATED' : 'TRACK ADDED TO REPOSITORY', 'success');

      setTrackForm({
        id: '',
        title: '',
        artist: '',
        url: '',
        duration: '3:00'
      });
    } catch (err: any) {
      console.error('Error adding track:', err);
      showToast(`SYNC FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteTrack = async (id: string) => {
    const updated = tracks.filter((t) => t.id !== id);
    try {
      await deleteCollectionItem('tracks', id);
      setTracks(updated);
      localStorage.setItem('aarav_tracks', JSON.stringify(updated));
      showToast('TRACK PURGED FROM SYSTEM', 'success');
    } catch (err: any) {
      console.error('Error deleting track:', err);
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const compiledStats = [
      { label: 'Projects Done', value: profileForm.statsProjectsValue, suffix: '+' },
      { label: 'Years Exp.', value: profileForm.statsExperienceValue, suffix: '+' },
      { label: 'Tracks Made', value: profileForm.statsTracksValue, suffix: '+' },
      { label: 'Automations', value: profileForm.statsAutomationsValue, suffix: '+' },
    ];

    const updatedProfile = {
      ...personalInfo,
      name: profileForm.name,
      title: profileForm.title,
      subtitle: profileForm.subtitle,
      bio: profileForm.bio,
      avatarUrl: profileForm.avatarUrl,
      location: profileForm.location,
      email: profileForm.email,
      currentFocus: profileForm.currentFocus,
      interests: profileForm.interests,
      resumeUrl: profileForm.resumeUrl,
      resumeFileName: profileForm.resumeFileName,
      logoUrl: profileForm.logoUrl,
      stats: compiledStats
    };

    try {
      await saveDocument('portfolio', 'personal_info', updatedProfile);
      setPersonalInfo(updatedProfile);
      localStorage.setItem('aarav_personalInfo', JSON.stringify(updatedProfile));
      showToast('PROFILE REPOSITORY DEPLOYED & LIVE!', 'success');
    } catch (err: any) {
      console.error('Error saving profile:', err);
      showToast(`SAVE FAILED: ${err.message || err}`, 'error');
    }
  };

  // Add Social Link Handler
  const handleAddSocial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialForm.name || !socialForm.url) return;

    const newSocial: SocialLink = {
      id: `sl-${Date.now()}`,
      name: socialForm.name,
      url: socialForm.url,
      iconName: socialForm.name,
      color: socialForm.color || '#00E5FF',
      glowColor: socialForm.glowColor || 'rgba(0, 229, 255, 0.45)',
    };

    // Filter duplicates of same platform name
    const filtered = socialLinks.filter((s) => s.name.toLowerCase() !== newSocial.name.toLowerCase());
    const updated = [...filtered, newSocial];
    
    try {
      await saveDocument('portfolio', 'social_links', { list: updated });
      setSocialLinks(updated);
      localStorage.setItem('aarav_socialLinks', JSON.stringify(updated));
      showToast('SOCIAL NODE REGISTERED', 'success');

      setSocialForm({
        name: 'GitHub',
        url: '',
        color: '#00E5FF',
        glowColor: 'rgba(0, 229, 255, 0.45)',
      });
    } catch (err: any) {
      console.error('Error adding social link:', err);
      showToast(`SYNC FAILED: ${err.message || err}`, 'error');
    }
  };

  const handleDeleteSocial = async (name: string) => {
    const updated = socialLinks.filter((s) => s.name !== name);
    try {
      await saveDocument('portfolio', 'social_links', { list: updated });
      setSocialLinks(updated);
      localStorage.setItem('aarav_socialLinks', JSON.stringify(updated));
      showToast('SOCIAL NODE PURGED', 'success');
    } catch (err: any) {
      console.error('Error deleting social link:', err);
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  // Delete message
  const handleDeleteMessage = async (id: string) => {
    const updated = messages.filter((m) => m.id !== id);
    try {
      await deleteCollectionItem('messages', id);
      setMessages(updated);
      localStorage.setItem('aarav_messages', JSON.stringify(updated));
      showToast('MESSAGE REMOVED FROM INDEX', 'success');
    } catch (err: any) {
      console.error('Error deleting message:', err);
      showToast(`DELETE FAILED: ${err.message || err}`, 'error');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-xl z-50 flex items-center justify-center p-4 overflow-y-auto select-none">
      <div className="bg-[#050512] border border-white/10 rounded-3xl w-full max-w-5xl p-6 md:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white cursor-pointer transition-colors border-none"
        >
          <X className="w-5 h-5" />
        </button>

        {!isAuthenticated ? (
          /* Login Panel */
          <div className="max-w-md mx-auto py-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] mx-auto mb-6 shadow-md">
              <Lock className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-2">
              System Admin Gateway
            </h3>
            <p className="text-xs font-mono text-gray-500 mb-6 uppercase tracking-wider">
              AUTHENTICATE PRIVATE NODE ACCESS FOR aarav_portfolio_core
            </p>

            {/* Google Sign In option */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoadingAuth}
              className="w-full py-3 mb-5 bg-white hover:bg-gray-100 text-black font-mono text-xs uppercase tracking-widest font-black rounded-xl hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] cursor-pointer border-none flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <Globe className="w-4 h-4 text-black" />
              <span>SIGN IN WITH GOOGLE</span>
            </button>

            <div className="flex items-center gap-3 my-4">
              <div className="h-px bg-white/10 flex-1"></div>
              <span className="text-[9px] font-mono text-gray-600 uppercase">OR SECURE KEY</span>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Admin Email (e.g. schollerbites@gmail.com)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0a0a20] border border-white/10 rounded-xl text-sm font-mono text-white placeholder-gray-700 focus:outline-none focus:border-[#00E5FF]/50"
                  required
                />
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Secure Access Key / Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 bg-[#0a0a20] border border-white/10 rounded-xl text-sm font-mono text-white placeholder-gray-700 focus:outline-none focus:border-[#00E5FF]/50"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white bg-transparent border-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {errorMsg && (
                <div className="text-[10px] font-mono text-rose-500 font-bold uppercase tracking-wider leading-relaxed">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoadingAuth}
                className="w-full py-3 bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-white font-mono text-xs uppercase tracking-widest font-black rounded-xl hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] cursor-pointer border-none disabled:opacity-50"
              >
                {isLoadingAuth ? 'VERIFYING ENCRYPTION...' : 'REQUEST SECURE HANDSHAKE'}
              </button>
            </form>
          </div>
        ) : (
          /* Admin Dashboard Dashboard */
          <div>
            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-[#00E5FF]" />
                <div>
                  <h3 className="text-xl font-display font-bold text-white">aarav_portfolio_core // Console</h3>
                  <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">LIVE INLINE EDIT ENGINE STATE: ENGAGED</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-[10px] font-mono uppercase tracking-wider cursor-pointer transition-colors shrink-0"
              >
                LOGOUT
              </button>
            </div>

            {/* Collection Tab Switchers */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { id: 'projects', label: `Projects (${projects.length})` },
                { id: 'timeline', label: `Timeline (${timeline.length})` },
                { id: 'skills', label: `Skills (${skills.length})` },
                { id: 'achievements', label: `Achievements (${achievements.length})` },
                { id: 'services', label: `Services (${services?.length || 0})` },
                { id: 'testimonials', label: `Testimonials (${testimonials?.length || 0})` },
                { id: 'theme_settings', label: 'Theme Settings' },
                { id: 'profile', label: 'Profile Bio' },
                { id: 'about_matrix', label: 'About & Skills Matrix' },
                { id: 'socials', label: `Socials (${socialLinks.length})` },
                { id: 'sections', label: 'Web Sections' },
                { id: 'messages', label: `Messages (${messages.length})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-2 text-xs font-mono rounded-lg uppercase tracking-wider transition-all cursor-pointer border-none ${
                    activeTab === tab.id
                      ? 'bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#00E5FF] font-bold'
                      : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB CONTENT GRID */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Form / Operations Column */}
              <div className="md:col-span-7 bg-[#0a0a20] p-5 rounded-2xl border border-white/5">
                <h4 className="text-xs font-mono text-[#8B5CF6] uppercase font-bold tracking-widest mb-4">
                  {activeTab === 'profile' ? 'Update Profile Credentials' : activeTab === 'about_matrix' ? 'Edit About Tabs & Skill Matrix' : activeTab === 'socials' ? 'Register New Social Node' : activeTab === 'messages' ? 'System Message Repository' : activeTab === 'sections' ? 'Manage Web Components' : activeTab === 'services' ? 'Synchronize Service Node' : activeTab === 'testimonials' ? 'Deploy Testimonial Node' : activeTab === 'theme_settings' ? 'Configure Design Theme Settings' : `Add New ${activeTab.slice(0, -1)}`}
                </h4>

                {/* PROFILE FORM */}
                {activeTab === 'profile' && (
                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Full Name</label>
                        <input
                          type="text"
                          required
                          value={profileForm.name}
                          onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Title Tagline</label>
                        <input
                          type="text"
                          required
                          value={profileForm.title}
                          onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Subtitle / System Header</label>
                        <input
                          type="text"
                          required
                          value={profileForm.subtitle}
                          onChange={(e) => setProfileForm({ ...profileForm, subtitle: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Location</label>
                        <input
                          type="text"
                          required
                          value={profileForm.location}
                          onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Public Email</label>
                        <input
                          type="email"
                          required
                          value={profileForm.email}
                          onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Current Focus</label>
                        <input
                          type="text"
                          required
                          value={profileForm.currentFocus}
                          onChange={(e) => setProfileForm({ ...profileForm, currentFocus: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Interests</label>
                      <input
                        type="text"
                        required
                        value={profileForm.interests}
                        onChange={(e) => setProfileForm({ ...profileForm, interests: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Biography (About Me text)</label>
                      <textarea
                        required
                        rows={3}
                        value={profileForm.bio}
                        onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                        className="w-full mt-1 p-2.5 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30 resize-none"
                      />
                    </div>

                    {/* Profile Image upload */}
                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">Profile Photo (Direct File Upload)</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="image/*"
                          id="profile-avatar-upload"
                          onChange={handleProfilePhotoUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="profile-avatar-upload"
                          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Choose File</span>
                        </label>
                        <div className="truncate text-[9px] font-mono text-gray-500">
                          {profileForm.avatarUrl.startsWith('data:image') ? 'Uploaded base64 image buffered' : 'Using default image URL'}
                        </div>
                      </div>
                      {profileForm.avatarUrl && (
                        <div className="mt-2.5">
                          <img
                            src={profileForm.avatarUrl}
                            alt="preview"
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-lg object-cover border border-white/15"
                          />
                        </div>
                      )}
                    </div>

                    {/* Hero Statistics Indicators */}
                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl space-y-4">
                      <h4 className="text-xs font-mono text-[#00E5FF] uppercase font-bold tracking-wider">Hero Statistics Metrics</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Projects Done</label>
                          <input
                            type="text"
                            required
                            value={profileForm.statsProjectsValue}
                            onChange={(e) => setProfileForm({ ...profileForm, statsProjectsValue: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Years Experience</label>
                          <input
                            type="text"
                            required
                            value={profileForm.statsExperienceValue}
                            onChange={(e) => setProfileForm({ ...profileForm, statsExperienceValue: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Tracks Made</label>
                          <input
                            type="text"
                            required
                            value={profileForm.statsTracksValue}
                            onChange={(e) => setProfileForm({ ...profileForm, statsTracksValue: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Automation Numbers</label>
                          <input
                            type="text"
                            required
                            value={profileForm.statsAutomationsValue}
                            onChange={(e) => setProfileForm({ ...profileForm, statsAutomationsValue: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Resume PDF upload */}
                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl space-y-3">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase">Downloadable Resume (PDF/Document or URL)</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.txt,image/*"
                          id="profile-resume-pdf-upload"
                          onChange={handlePdfUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="profile-resume-pdf-upload"
                          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#00E5FF]" />
                          <span>Upload Resume File</span>
                        </label>
                        <div className="text-[10px] font-mono max-w-[250px] flex flex-col gap-0.5 shrink">
                          {profileForm.resumeUrl && profileForm.resumeUrl.startsWith('data:') ? (
                            <div className="flex flex-col">
                              <span className="text-emerald-400 font-bold uppercase tracking-wider text-[8px]">✓ Selected & Loaded</span>
                              <span className="text-gray-300 truncate max-w-[180px] font-medium" title={profileForm.resumeFileName}>{profileForm.resumeFileName || 'resume_file'}</span>
                            </div>
                          ) : profileForm.resumeUrl && profileForm.resumeUrl !== '#' ? (
                            <div className="flex flex-col">
                              <span className="text-cyan-400 font-bold uppercase tracking-wider text-[8px]">✓ Custom Link Active</span>
                              <span className="text-gray-400 truncate max-w-[180px]" title={profileForm.resumeUrl}>{profileForm.resumeUrl}</span>
                            </div>
                          ) : (
                            <span className="text-gray-500 italic">No custom resume loaded</span>
                          )}
                        </div>
                      </div>

                      <div className="border-t border-white/5 pt-2.5">
                        <label className="text-[9px] font-mono text-gray-500 uppercase">Or Paste Resume Link (Google Drive, Dropbox, etc.)</label>
                        <input
                          type="text"
                          placeholder="https://drive.google.com/..."
                          value={profileForm.resumeUrl && !profileForm.resumeUrl.startsWith('data:') ? profileForm.resumeUrl : ''}
                          onChange={(e) => setProfileForm({ ...profileForm, resumeUrl: e.target.value })}
                          className="w-full mt-1.5 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                    </div>

                    {/* Logo Image upload */}
                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">Custom App Logo (Navbar & Footer)</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="image/*"
                          id="profile-logo-upload"
                          onChange={handleLogoUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="profile-logo-upload"
                          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Choose Logo Image</span>
                        </label>
                        <div className="truncate text-[9px] font-mono text-gray-500">
                          {profileForm.logoUrl ? 'Uploaded base64 logo buffered' : 'No custom logo uploaded (fallback to text "AM")'}
                        </div>
                      </div>
                      {profileForm.logoUrl && (
                        <div className="mt-2.5">
                          <img
                            src={profileForm.logoUrl}
                            alt="logo preview"
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-lg object-contain bg-slate-900 p-1 border border-white/15"
                          />
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Save className="w-3.5 h-3.5 inline mr-1" /> Synchronize Profile
                    </button>
                  </form>
                )}

                {/* ABOUT & SKILLS MATRIX FORM */}
                {activeTab === 'about_matrix' && (
                  <form onSubmit={handleSaveAboutMatrix} className="space-y-6">
                    
                    {/* Story Section Card */}
                    <div className="p-4 bg-slate-950/70 border border-white/5 rounded-xl space-y-4">
                      <h5 className="text-xs font-mono text-[#00E5FF] uppercase font-bold tracking-wider border-b border-white/5 pb-2">1. STYLED STORY TAB</h5>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Story Section Title</label>
                        <input
                          type="text"
                          required
                          value={aboutMatrixForm.aboutStoryTitle}
                          onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryTitle: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Paragraph 1 (The Beginning)</label>
                        <textarea
                          required
                          rows={2}
                          value={aboutMatrixForm.aboutStoryParagraph1}
                          onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryParagraph1: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30 resize-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Paragraph 2 (The Progress)</label>
                        <textarea
                          required
                          rows={2}
                          value={aboutMatrixForm.aboutStoryParagraph2}
                          onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryParagraph2: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30 resize-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Paragraph 3 (The Philosophy)</label>
                        <textarea
                          required
                          rows={2}
                          value={aboutMatrixForm.aboutStoryParagraph3}
                          onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryParagraph3: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30 resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Bullet 1 Label</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutStoryBullet1Label}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryBullet1Label: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Bullet 1 text</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutStoryBullet1Text}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryBullet1Text: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Bullet 2 Label</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutStoryBullet2Label}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryBullet2Label: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Bullet 2 text</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutStoryBullet2Text}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryBullet2Text: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Bullet 3 Label</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutStoryBullet3Label}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryBullet3Label: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Bullet 3 text</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutStoryBullet3Text}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutStoryBullet3Text: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Experience Section Card */}
                    <div className="p-4 bg-slate-950/70 border border-white/5 rounded-xl space-y-4">
                      <h5 className="text-xs font-mono text-[#00E5FF] uppercase font-bold tracking-wider border-b border-white/5 pb-2">2. EXPERIENCE TIMELINE TAB</h5>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Experience Section Title</label>
                        <input
                          type="text"
                          required
                          value={aboutMatrixForm.aboutExperienceTitle}
                          onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperienceTitle: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                      
                      {/* Landmark 1 */}
                      <div className="p-3 bg-slate-900 rounded-lg space-y-3">
                        <span className="text-[9px] font-mono text-[#8B5CF6] uppercase font-bold">Landmark 1 (Present Role)</span>
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="text-[9px] font-mono text-gray-400 uppercase">Period</label>
                            <input
                              type="text"
                              required
                              value={aboutMatrixForm.aboutExperiencePeriod1}
                              onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperiencePeriod1: e.target.value })}
                              className="w-full mt-1 p-1.5 bg-slate-950 border border-white/5 rounded text-xs text-white font-mono focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400 uppercase">Role</label>
                            <input
                              type="text"
                              required
                              value={aboutMatrixForm.aboutExperienceRole1}
                              onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperienceRole1: e.target.value })}
                              className="w-full mt-1 p-1.5 bg-slate-950 border border-white/5 rounded text-xs text-white font-mono focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400 uppercase">Company</label>
                            <input
                              type="text"
                              required
                              value={aboutMatrixForm.aboutExperienceCompany1}
                              onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperienceCompany1: e.target.value })}
                              className="w-full mt-1 p-1.5 bg-slate-950 border border-white/5 rounded text-xs text-white font-mono focus:outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[9px] font-mono text-gray-400 uppercase">Description</label>
                          <textarea
                            required
                            rows={2}
                            value={aboutMatrixForm.aboutExperienceDesc1}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperienceDesc1: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-950 border border-white/5 rounded text-xs text-white font-mono focus:outline-none resize-none"
                          />
                        </div>
                      </div>

                      {/* Landmark 2 */}
                      <div className="p-3 bg-slate-900 rounded-lg space-y-3">
                        <span className="text-[9px] font-mono text-[#8B5CF6] uppercase font-bold">Landmark 2 (Past Role)</span>
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="text-[9px] font-mono text-gray-400 uppercase">Period</label>
                            <input
                              type="text"
                              required
                              value={aboutMatrixForm.aboutExperiencePeriod2}
                              onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperiencePeriod2: e.target.value })}
                              className="w-full mt-1 p-1.5 bg-slate-950 border border-white/5 rounded text-xs text-white font-mono focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400 uppercase">Role</label>
                            <input
                              type="text"
                              required
                              value={aboutMatrixForm.aboutExperienceRole2}
                              onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperienceRole2: e.target.value })}
                              className="w-full mt-1 p-1.5 bg-slate-950 border border-white/5 rounded text-xs text-white font-mono focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400 uppercase">Company</label>
                            <input
                              type="text"
                              required
                              value={aboutMatrixForm.aboutExperienceCompany2}
                              onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperienceCompany2: e.target.value })}
                              className="w-full mt-1 p-1.5 bg-slate-950 border border-white/5 rounded text-xs text-white font-mono focus:outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[9px] font-mono text-gray-400 uppercase">Description</label>
                          <textarea
                            required
                            rows={2}
                            value={aboutMatrixForm.aboutExperienceDesc2}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutExperienceDesc2: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-950 border border-white/5 rounded text-xs text-white font-mono focus:outline-none resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Mission Section Card */}
                    <div className="p-4 bg-slate-950/70 border border-white/5 rounded-xl space-y-4">
                      <h5 className="text-xs font-mono text-[#00E5FF] uppercase font-bold tracking-wider border-b border-white/5 pb-2">3. MISSION & CORE PHILOSOPHY TAB</h5>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Mission Section Title</label>
                        <input
                          type="text"
                          required
                          value={aboutMatrixForm.aboutMissionTitle}
                          onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionTitle: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Mission Paragraph 1</label>
                        <textarea
                          required
                          rows={2}
                          value={aboutMatrixForm.aboutMissionParagraph1}
                          onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionParagraph1: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30 resize-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Mission Paragraph 2</label>
                        <textarea
                          required
                          rows={2}
                          value={aboutMatrixForm.aboutMissionParagraph2}
                          onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionParagraph2: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30 resize-none"
                        />
                      </div>

                      {/* Philosophy Grid Item 1 */}
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Philosophy Card 1 Title</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutMissionGrid1Title}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionGrid1Title: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Philosophy Card 1 Desc</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutMissionGrid1Desc}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionGrid1Desc: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Philosophy Grid Item 2 */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Philosophy Card 2 Title</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutMissionGrid2Title}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionGrid2Title: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Philosophy Card 2 Desc</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutMissionGrid2Desc}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionGrid2Desc: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Philosophy Grid Item 3 */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Philosophy Card 3 Title</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutMissionGrid3Title}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionGrid3Title: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Philosophy Card 3 Desc</label>
                          <input
                            type="text"
                            required
                            value={aboutMatrixForm.aboutMissionGrid3Desc}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, aboutMissionGrid3Desc: e.target.value })}
                            className="w-full mt-1 p-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Creative Radar Skill Matrix Section */}
                    <div className="p-4 bg-slate-950/70 border border-white/5 rounded-xl space-y-4">
                      <h5 className="text-xs font-mono text-[#00E5FF] uppercase font-bold tracking-wider border-b border-white/5 pb-2">4. RADAR INTERACTIVE SKILLS MATRIX</h5>
                      <p className="text-[9px] font-mono text-gray-500 uppercase leading-relaxed">Adjust these scores directly to redraw the SVG Star Map Radar Chart visually inside the "Creative Matrix" section in real-time.</p>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-gray-400">
                            <span>WEB ARCHITECTURE (Current: {aboutMatrixForm.skillMatrixWeb}%)</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            value={aboutMatrixForm.skillMatrixWeb}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, skillMatrixWeb: Number(e.target.value) })}
                            className="w-full accent-[#00E5FF] bg-slate-900 h-1.5 rounded-lg mt-1"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-gray-400">
                            <span>AI & INTELLIGENT NODES (Current: {aboutMatrixForm.skillMatrixAIML}%)</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            value={aboutMatrixForm.skillMatrixAIML}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, skillMatrixAIML: Number(e.target.value) })}
                            className="w-full accent-[#00E5FF] bg-slate-900 h-1.5 rounded-lg mt-1"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-gray-400">
                            <span>AESTHETIC & INTERACTION (Current: {aboutMatrixForm.skillMatrixDesign}%)</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            value={aboutMatrixForm.skillMatrixDesign}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, skillMatrixDesign: Number(e.target.value) })}
                            className="w-full accent-[#00E5FF] bg-slate-900 h-1.5 rounded-lg mt-1"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-gray-400">
                            <span>CI/CD PIPELINE AUTOMATION (Current: {aboutMatrixForm.skillMatrixAutomation}%)</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            value={aboutMatrixForm.skillMatrixAutomation}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, skillMatrixAutomation: Number(e.target.value) })}
                            className="w-full accent-[#00E5FF] bg-slate-900 h-1.5 rounded-lg mt-1"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-gray-400">
                            <span>DEVELOPER UTILS & CONTAINER (Current: {aboutMatrixForm.skillMatrixTools}%)</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            value={aboutMatrixForm.skillMatrixTools}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, skillMatrixTools: Number(e.target.value) })}
                            className="w-full accent-[#00E5FF] bg-slate-900 h-1.5 rounded-lg mt-1"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-gray-400">
                            <span>MUSIC DESIGN & SYNTHESIS (Current: {aboutMatrixForm.skillMatrixMusic}%)</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            value={aboutMatrixForm.skillMatrixMusic}
                            onChange={(e) => setAboutMatrixForm({ ...aboutMatrixForm, skillMatrixMusic: Number(e.target.value) })}
                            className="w-full accent-[#00E5FF] bg-slate-900 h-1.5 rounded-lg mt-1"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Save className="w-3.5 h-3.5 inline mr-1" /> Synchronize About & Skills Matrix
                    </button>
                  </form>
                )}

                {/* SOCIALS FORM */}
                {activeTab === 'socials' && (
                  <form onSubmit={handleAddSocial} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Platform Name</label>
                        <select
                          value={socialForm.name}
                          onChange={(e) => setSocialForm({ ...socialForm, name: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        >
                          <option value="GitHub">GitHub</option>
                          <option value="LinkedIn">LinkedIn</option>
                          <option value="Instagram">Instagram</option>
                          <option value="YouTube">YouTube</option>
                          <option value="Facebook">Facebook</option>
                          <option value="X (Twitter)">X (Twitter)</option>
                          <option value="Discord">Discord</option>
                          <option value="Behance">Behance</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Brand Theme Color</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. #00E5FF"
                          value={socialForm.color}
                          onChange={(e) => setSocialForm({ ...socialForm, color: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Redirect URL</label>
                      <input
                        type="url"
                        required
                        placeholder="https://example.com/username"
                        value={socialForm.url}
                        onChange={(e) => setSocialForm({ ...socialForm, url: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Glow Halo Color</label>
                      <input
                        type="text"
                        required
                        placeholder="rgba(0, 229, 255, 0.45)"
                        value={socialForm.glowColor}
                        onChange={(e) => setSocialForm({ ...socialForm, glowColor: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 inline mr-1" /> Add Social Connection
                    </button>
                  </form>
                )}

                {/* SECTIONS FORM */}
                {activeTab === 'sections' && (
                  <div className="space-y-4">
                    <p className="text-[11px] font-mono text-gray-400 uppercase leading-relaxed">
                      Toggle the visibility of individual page modules across your public-facing cinematic digital landscape.
                    </p>
                    <div className="p-4 bg-slate-950/80 border border-white/5 rounded-xl space-y-3">
                      {[
                        { key: 'hero', name: 'Hero Introduction Header', desc: 'Displays name, title, avatar, and active stats badge.' },
                        { key: 'about', name: 'About Identity Bento', desc: 'Main about text, tabs (story, experience, mission), and profile bento card.' },
                        { key: 'skills', name: 'Skills Distribution & Radar', desc: 'Circular percentage meters and dynamic trigonometry radar charts.' },
                        { key: 'projects', name: 'Projects Grid Portfolio', desc: 'Fully customizable card lists of what you have built.' },
                        { key: 'timeline', name: 'Career Milestones Timeline', desc: 'Vertically sequenced professional landmarks with category icons.' },
                        { key: 'achievements', name: 'Achievements & Honors', desc: 'Recognitions, certified credentials, and badges gallery.' },
                        { key: 'contact', name: 'Interactive Cyber Contact Node', desc: 'Secured instant contact message feedback terminal.' },
                        { key: 'musicPlayer', name: 'Background Audio Deck Component', desc: 'A floating music synthesizer controller panel.' }
                      ].map((item) => (
                        <div key={item.key} className="flex items-start justify-between gap-4 p-2.5 bg-white/[0.02] border border-white/5 rounded-lg hover:border-[#00E5FF]/20 transition-all">
                          <div className="space-y-0.5">
                            <span className="text-xs font-mono font-bold text-white uppercase tracking-wide">{item.name}</span>
                            <p className="text-[10px] text-gray-500 font-sans leading-normal">{item.desc}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = { ...visibleSections, [item.key]: !visibleSections[item.key] };
                              setVisibleSections(updated);
                              localStorage.setItem('aarav_visible_sections', JSON.stringify(updated));
                              saveDocument('portfolio', 'visible_sections', updated);
                              showToast(`${item.key.toUpperCase()} VISIBILITY STATE TOGGLED`, 'success');
                            }}
                            className={`px-3 py-1 text-[10px] font-mono uppercase font-black tracking-wider rounded border cursor-pointer transition-all ${
                              visibleSections[item.key]
                                ? 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30'
                                : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            }`}
                          >
                            {visibleSections[item.key] ? 'ENABLED' : 'DISABLED'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* MUSIC FORM */}
                {activeTab === 'music' && (
                  <form onSubmit={handleAddTrack} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Track Title</label>
                        <input
                          type="text"
                          required
                          value={trackForm.title}
                          onChange={(e) => setTrackForm({ ...trackForm, title: e.target.value })}
                          placeholder="e.g. Neon Horizon"
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Artist Name</label>
                        <input
                          type="text"
                          required
                          value={trackForm.artist}
                          onChange={(e) => setTrackForm({ ...trackForm, artist: e.target.value })}
                          placeholder="e.g. Aarav Malik"
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Duration String</label>
                        <input
                          type="text"
                          value={trackForm.duration}
                          onChange={(e) => setTrackForm({ ...trackForm, duration: e.target.value })}
                          placeholder="e.g. 5:44"
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-[#00E5FF]/30"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Track Source (Audio File Upload)</label>
                        <div className="flex items-center gap-3 mt-1.5">
                          <input
                            type="file"
                            accept="audio/mp3,audio/mpeg,audio/wav"
                            id="track-audio-upload"
                            onChange={handleTrackAudioUpload}
                            className="hidden"
                          />
                          <label
                            htmlFor="track-audio-upload"
                            className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors"
                          >
                            <Music className="w-3.5 h-3.5" />
                            <span>Select MP3</span>
                          </label>
                          <div className="truncate text-[9px] font-mono text-gray-500 max-w-[120px]">
                            {trackForm.url ? (trackForm.url.startsWith('data:') ? 'Audio Buffer Ready' : 'URL linked') : 'No file selected'}
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/30 text-[#00E5FF] font-mono text-[10px] uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 inline mr-1" /> {trackForm.id ? 'Update Audio Node' : 'Register Audio Node'}
                    </button>
                  </form>
                )}

                {/* MESSAGES VIEW */}
                {activeTab === 'messages' && (
                  <div className="space-y-4 text-slate-300 font-mono text-xs max-h-[500px] overflow-y-auto pr-1">
                    {messages.length === 0 ? (
                      <div className="text-center py-12 text-gray-500 uppercase tracking-widest text-[10px]">
                        No communications logged in received folder yet.
                      </div>
                    ) : (
                      messages.map((m) => (
                        <div key={m.id} className="p-4 bg-slate-950/80 border border-white/5 rounded-xl space-y-2 relative group hover:border-[#00E5FF]/20 transition-all">
                          <button
                            onClick={() => handleDeleteMessage(m.id)}
                            className="absolute top-3 right-3 p-1 bg-white/5 hover:bg-rose-500/20 text-gray-500 hover:text-rose-400 rounded transition-colors cursor-pointer border-none"
                            title="Delete this message"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <div className="text-[10px] text-gray-500">
                            {new Date(m.timestamp).toLocaleString()}
                          </div>
                          <div>
                            <span className="text-gray-400">FROM:</span> <span className="text-white font-bold">{m.name}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">EMAIL:</span>{' '}
                            <a href={`mailto:${m.email}`} className="text-[#00E5FF] hover:underline">
                              {m.email} (Click to reply)
                            </a>
                          </div>
                          <div className="p-2.5 bg-slate-900/60 rounded text-slate-300 whitespace-pre-wrap font-sans text-xs">
                            {m.message}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* PROJECTS FORM */}
                {activeTab === 'projects' && (
                  <form onSubmit={handleAddProject} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Title</label>
                        <input
                          type="text"
                          required
                          placeholder="Project Title"
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Category</label>
                        <div className="flex gap-2 mt-1">
                          <select
                            value={['AI', 'Web', 'Music', 'Automation', 'Product', 'Web App'].includes(projectForm.category || '') ? projectForm.category : 'Custom'}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (val !== 'Custom') {
                                setProjectForm({ ...projectForm, category: val });
                              } else if (projectForm.category && ['AI', 'Web', 'Music', 'Automation', 'Product', 'Web App'].includes(projectForm.category)) {
                                setProjectForm({ ...projectForm, category: '' });
                              }
                            }}
                            className="w-1/2 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                          >
                            <option value="AI">AI</option>
                            <option value="Web">Web</option>
                            <option value="Music">Music</option>
                            <option value="Automation">Automation</option>
                            <option value="Product">Product</option>
                            <option value="Web App">Web App</option>
                            <option value="Custom">Custom/Other...</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Enter category name"
                            value={projectForm.category || ''}
                            onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                            className="w-1/2 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Description</label>
                      <textarea
                        required
                        placeholder="Core project description text..."
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none resize-none h-16"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Tags (comma separated)</label>
                        <input
                          type="text"
                          placeholder="React, PyTorch, C++"
                          value={inputTagString}
                          onChange={(e) => setInputTagString(e.target.value)}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Demo Live URL (Web browse link)</label>
                        <input
                          type="text"
                          placeholder="e.g. https://my-demo.com"
                          value={projectForm.liveUrl}
                          onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Thumbnail File upload */}
                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">Project Thumbnail (Direct File Upload)</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="image/*"
                          id="thumbnail-upload"
                          onChange={handleThumbnailUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="thumbnail-upload"
                          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Choose Thumbnail File</span>
                        </label>
                        <div className="truncate text-[9px] font-mono text-gray-500">
                          {projectForm.image?.startsWith('data:image') ? 'Uploaded base64 thumbnail buffered' : 'Using default placeholder URL'}
                        </div>
                      </div>
                      {projectForm.image && (
                        <div className="mt-2.5">
                          <img
                            src={projectForm.image}
                            alt="preview"
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-lg object-cover border border-white/15"
                          />
                        </div>
                      )}
                    </div>

                    {/* Audio Track upload */}
                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">Project Audio Track (Direct File Upload)</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          accept="audio/*"
                          id="audio-upload"
                          onChange={handleAudioUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="audio-upload"
                          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Choose Audio File</span>
                        </label>
                        <div className="truncate text-[9px] font-mono text-gray-500">
                          {projectForm.audioUrl?.startsWith('data:audio') ? 'Audio track buffered successfully' : 'No track attached'}
                        </div>
                      </div>
                    </div>

                    {/* Deliverable/Asset File upload */}
                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1.5">Deliverable / Product File Attachment (Direct File Upload)</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="file"
                          id="deliverable-file-upload"
                          onChange={handleDeliverableFileUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="deliverable-file-upload"
                          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5 text-[#00E5FF]" />
                          <span>Choose Deliverable File</span>
                        </label>
                        <div className="truncate text-[9px] font-mono text-gray-500 max-w-xs">
                          {projectForm.fileUrl ? (
                            <span className="text-emerald-400">Attached: {projectForm.fileName || 'custom_asset_data'}</span>
                          ) : (
                            'No product file attached'
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-1.5">
                      <label className="flex items-center gap-2 text-[10px] font-mono text-gray-400 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={projectForm.isFeatured}
                          onChange={(e) => setProjectForm({ ...projectForm, isFeatured: e.target.checked })}
                          className="rounded text-[#8B5CF6] focus:ring-0 bg-slate-950 border-white/5"
                        />
                        Highlight in Featured Panel
                      </label>
                      <label className="flex items-center gap-2 text-[10px] font-mono text-gray-400 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={projectForm.isLive}
                          onChange={(e) => setProjectForm({ ...projectForm, isLive: e.target.checked })}
                          className="rounded text-[#00E5FF] focus:ring-0 bg-slate-950 border-white/5"
                        />
                        Live Demo available
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 inline mr-1" /> Add Project
                    </button>
                  </form>
                )}

                {/* TIMELINE FORM */}
                {activeTab === 'timeline' && (
                  <form onSubmit={handleAddTimeline} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Year</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 2025"
                          value={timelineForm.year}
                          onChange={(e) => setTimelineForm({ ...timelineForm, year: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Category</label>
                        <select
                          value={timelineForm.category}
                          onChange={(e) => setTimelineForm({ ...timelineForm, category: e.target.value as any })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        >
                          <option value="Education">Education</option>
                          <option value="Project">Project</option>
                          <option value="Achievement">Achievement</option>
                          <option value="Skill">Skill</option>
                          <option value="Future">Future</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Custom Node Logo (Optional)</label>
                      <div className="flex items-center gap-3 mt-1.5">
                        <input
                          type="file"
                          accept="image/*"
                          id="timeline-logo-upload"
                          onChange={handleTimelineLogoUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="timeline-logo-upload"
                          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Upload Custom Logo</span>
                        </label>
                        {timelineForm.logoUrl && (
                          <img src={timelineForm.logoUrl} className="w-8 h-8 rounded-full border border-white/10 object-cover" alt="preview" />
                        )}
                        <div className="text-[9px] font-mono text-gray-500 uppercase">Replaces default category icon</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Built SaaS platform"
                          value={timelineForm.title}
                          onChange={(e) => setTimelineForm({ ...timelineForm, title: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Subtitle</label>
                        <input
                          type="text"
                          placeholder="e.g. AI Content Studio"
                          value={timelineForm.subtitle}
                          onChange={(e) => setTimelineForm({ ...timelineForm, subtitle: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Description</label>
                      <textarea
                        required
                        placeholder="Details of the event..."
                        value={timelineForm.description}
                        onChange={(e) => setTimelineForm({ ...timelineForm, description: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none resize-none h-20"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Icon Name</label>
                      <select
                        value={timelineForm.iconName}
                        onChange={(e) => setTimelineForm({ ...timelineForm, iconName: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                      >
                        <option value="Code">Code</option>
                        <option value="Server">Server / Briefcase</option>
                        <option value="Rocket">Rocket</option>
                        <option value="Award">Award / Trophy</option>
                        <option value="TrendingUp">TrendingUp</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 inline mr-1" /> Add Journey Step
                    </button>
                  </form>
                )}

                {/* SKILLS FORM */}
                {activeTab === 'skills' && (
                  <form onSubmit={handleAddSkill} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Skill Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. PyTorch"
                          value={skillForm.name}
                          onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Category</label>
                        <select
                          value={skillForm.category}
                          onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value as any })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        >
                          <option value="Web">Web (Core UI)</option>
                          <option value="Backend">Backend / AI</option>
                          <option value="Tools">Developer Tools</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Skill Level ({skillForm.level}%)</label>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={skillForm.level}
                          onChange={(e) => setSkillForm({ ...skillForm, level: Number(e.target.value) })}
                          className="w-full mt-3 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-[#00E5FF]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Icon Representation</label>
                        <select
                          value={skillForm.iconName}
                          onChange={(e) => setSkillForm({ ...skillForm, iconName: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        >
                          <option value="React">React</option>
                          <option value="Node">Node.js</option>
                          <option value="Python">Python</option>
                          <option value="Database">Database</option>
                          <option value="Figma">Figma</option>
                          <option value="Code">Custom Code</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 inline mr-1" /> Add Skill
                    </button>
                  </form>
                )}

                {/* ACHIEVEMENTS FORM */}
                {activeTab === 'achievements' && (
                  <form onSubmit={handleAddAchievement} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Achievement Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. AWS Certified Practitioner"
                          value={achievementForm.title}
                          onChange={(e) => setAchievementForm({ ...achievementForm, title: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Category</label>
                        <select
                          value={achievementForm.category}
                          onChange={(e) => setAchievementForm({ ...achievementForm, category: e.target.value as any })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        >
                          <option value="Certificate">Certificate</option>
                          <option value="Award">Award</option>
                          <option value="Badge">Badge</option>
                          <option value="Recognition">Recognition</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Issuer</label>
                        <input
                          type="text"
                          placeholder="e.g. National Council"
                          value={achievementForm.issuer}
                          onChange={(e) => setAchievementForm({ ...achievementForm, issuer: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Custom Badge Image (Optional)</label>
                        <div className="flex items-center gap-3 mt-1.5">
                          <input
                            type="file"
                            accept="image/*"
                            id="achievement-image-upload"
                            onChange={handleAchievementImageUpload}
                            className="hidden"
                          />
                          <label
                            htmlFor="achievement-image-upload"
                            className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-mono uppercase cursor-pointer flex items-center gap-1.5 border border-white/10 transition-colors"
                          >
                            <ImageIcon className="w-3.5 h-3.5" />
                            <span>Upload Badge</span>
                          </label>
                          {achievementForm.imageUrl && (
                            <img src={achievementForm.imageUrl} className="w-8 h-8 rounded border border-white/10 object-cover" alt="preview" />
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Year / Period</label>
                        <input
                          type="text"
                          placeholder="e.g. 2024"
                          value={achievementForm.year}
                          onChange={(e) => setAchievementForm({ ...achievementForm, year: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Highlight Badge</label>
                        <input
                          type="text"
                          placeholder="e.g. TOP 1%"
                          value={achievementForm.highlight}
                          onChange={(e) => setAchievementForm({ ...achievementForm, highlight: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Description</label>
                      <input
                        type="text"
                        required
                        placeholder="Detail of recognition"
                        value={achievementForm.description}
                        onChange={(e) => setAchievementForm({ ...achievementForm, description: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 inline mr-1" /> Save Honor
                    </button>
                  </form>
                )}

                {/* SERVICES FORM */}
                {activeTab === 'services' && (
                  <form onSubmit={handleAddService} className="space-y-4">
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Service Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Full-Stack Web Development"
                        value={serviceForm.title}
                        onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Service Description</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Detail the stack, approach, and deliverables..."
                        value={serviceForm.description}
                        onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none resize-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Icon Node</label>
                      <select
                        value={serviceForm.iconName}
                        onChange={(e) => setServiceForm({ ...serviceForm, iconName: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                      >
                        <option value="Brain">Brain (AI / Logic)</option>
                        <option value="Code">Code (Development)</option>
                        <option value="Palette">Palette (UX/UI Design)</option>
                        <option value="Music">Music (Audio Synth)</option>
                        <option value="Globe">Globe (Cloud / Deployment)</option>
                        <option value="Server">Server (Backend Systems)</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Save className="w-3.5 h-3.5 inline mr-1" /> Deploy Service Node
                    </button>
                  </form>
                )}

                {/* TESTIMONIALS FORM */}
                {activeTab === 'testimonials' && (
                  <form onSubmit={handleAddTestimonial} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Client Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. John Doe"
                          value={testimonialForm.name}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 uppercase">Client Role/Company</label>
                        <input
                          type="text"
                          placeholder="e.g. Founder, CEO"
                          value={testimonialForm.role}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })}
                          className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Content / Review</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Type clients feedback..."
                        value={testimonialForm.content}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, content: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none resize-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-gray-400 uppercase">Client Avatar URL (Optional)</label>
                      <input
                        type="text"
                        placeholder="Image URL or leave empty for default avatar"
                        value={testimonialForm.avatarUrl}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, avatarUrl: e.target.value })}
                        className="w-full mt-1 p-2 bg-slate-950/80 border border-white/5 rounded-lg text-xs text-white font-mono focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Save className="w-3.5 h-3.5 inline mr-1" /> Deploy Testimonial Node
                    </button>
                  </form>
                )}

                {/* THEME SETTINGS FORM */}
                {activeTab === 'theme_settings' && (
                  <form onSubmit={handleSaveThemeSettings} className="space-y-6">
                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl space-y-4">
                      <h5 className="text-[10px] font-mono text-[#00E5FF] uppercase font-bold tracking-wider border-b border-white/5 pb-1.5">Preset Theme Configurator</h5>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { themeName: 'Cyber Cyan', primaryColor: '#00E5FF', secondaryColor: '#8B5CF6', accentColor: '#FF3CAC', background: '#03030c' },
                          { themeName: 'Emerald Matrix', primaryColor: '#10B981', secondaryColor: '#059669', accentColor: '#34D399', background: '#022c22' },
                          { themeName: 'Sunset Rose', primaryColor: '#F43F5E', secondaryColor: '#F59E0B', accentColor: '#D946EF', background: '#0f050b' },
                          { themeName: 'Retro Gold', primaryColor: '#EAB308', secondaryColor: '#CA8A04', accentColor: '#FDE047', background: '#110d02' },
                          { themeName: 'Cosmic Abyss', primaryColor: '#6366F1', secondaryColor: '#4F46E5', accentColor: '#EC4899', background: '#020211' }
                        ].map((p) => (
                          <button
                            key={p.themeName}
                            type="button"
                            onClick={() => setThemeForm(p)}
                            className="p-2 text-[10px] font-mono text-left bg-white/5 hover:bg-white/10 rounded-lg border border-white/5 flex items-center justify-between cursor-pointer transition-colors"
                          >
                            <span>{p.themeName}</span>
                            <div className="flex gap-0.5">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.primaryColor }}></span>
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.secondaryColor }}></span>
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.background }}></span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-slate-950/70 border border-white/5 rounded-xl space-y-3">
                      <h5 className="text-[10px] font-mono text-[#8B5CF6] uppercase font-bold tracking-wider border-b border-white/5 pb-1.5">Manual Hex Customization</h5>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Primary Color</label>
                          <div className="flex items-center gap-2 mt-1">
                            <input
                              type="color"
                              value={themeForm.primaryColor}
                              onChange={(e) => setThemeForm({ ...themeForm, primaryColor: e.target.value })}
                              className="w-8 h-8 rounded border-none bg-transparent cursor-pointer"
                            />
                            <input
                              type="text"
                              required
                              value={themeForm.primaryColor}
                              onChange={(e) => setThemeForm({ ...themeForm, primaryColor: e.target.value })}
                              className="flex-1 p-1 bg-slate-900 border border-white/5 rounded text-xs text-white font-mono uppercase"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Secondary Color</label>
                          <div className="flex items-center gap-2 mt-1">
                            <input
                              type="color"
                              value={themeForm.secondaryColor}
                              onChange={(e) => setThemeForm({ ...themeForm, secondaryColor: e.target.value })}
                              className="w-8 h-8 rounded border-none bg-transparent cursor-pointer"
                            />
                            <input
                              type="text"
                              required
                              value={themeForm.secondaryColor}
                              onChange={(e) => setThemeForm({ ...themeForm, secondaryColor: e.target.value })}
                              className="flex-1 p-1 bg-slate-900 border border-white/5 rounded text-xs text-white font-mono uppercase"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Accent / Glow</label>
                          <div className="flex items-center gap-2 mt-1">
                            <input
                              type="color"
                              value={themeForm.accentColor}
                              onChange={(e) => setThemeForm({ ...themeForm, accentColor: e.target.value })}
                              className="w-8 h-8 rounded border-none bg-transparent cursor-pointer"
                            />
                            <input
                              type="text"
                              required
                              value={themeForm.accentColor}
                              onChange={(e) => setThemeForm({ ...themeForm, accentColor: e.target.value })}
                              className="flex-1 p-1 bg-slate-900 border border-white/5 rounded text-xs text-white font-mono uppercase"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 uppercase">Background Tone</label>
                          <div className="flex items-center gap-2 mt-1">
                            <input
                              type="color"
                              value={themeForm.background}
                              onChange={(e) => setThemeForm({ ...themeForm, background: e.target.value })}
                              className="w-8 h-8 rounded border-none bg-transparent cursor-pointer"
                            />
                            <input
                              type="text"
                              required
                              value={themeForm.background}
                              onChange={(e) => setThemeForm({ ...themeForm, background: e.target.value })}
                              className="flex-1 p-1 bg-slate-900 border border-white/5 rounded text-xs text-white font-mono uppercase"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#8B5CF6]/25 hover:bg-[#8B5CF6]/40 border border-[#8B5CF6]/50 text-white font-mono text-xs uppercase font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      <Save className="w-3.5 h-3.5 inline mr-1" /> Deploy Theme Settings
                    </button>
                  </form>
                )}

              </div>

              {/* Items List Column */}
              <div className="md:col-span-5 bg-slate-950/60 p-4 rounded-2xl border border-white/5 max-h-[500px] overflow-y-auto">
                <h4 className="text-xs font-mono text-gray-400 uppercase mb-3">
                  {activeTab === 'profile' ? 'Profile Summary' : activeTab === 'messages' ? 'Audit Logs' : 'Current Items'}
                </h4>

                {/* PROFILE VIEW MODE */}
                {activeTab === 'profile' && (
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-3 font-mono text-[10px] text-gray-400">
                    <div>
                      <div className="text-gray-500 uppercase">Live Identity:</div>
                      <div className="text-white text-xs mt-0.5">{profileForm.name}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 uppercase">Profession Tag:</div>
                      <div className="text-[#00E5FF] mt-0.5">{profileForm.title}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 uppercase">Contact coordinates:</div>
                      <div className="text-slate-200 mt-0.5">{profileForm.email}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 uppercase">Location metrics:</div>
                      <div className="text-slate-200 mt-0.5">{profileForm.location}</div>
                    </div>
                  </div>
                )}

                {/* SOCIALS LIST */}
                {activeTab === 'socials' && (
                  <div className="space-y-2">
                    {socialLinks.map((s) => (
                      <div key={s.name} className="p-2.5 bg-white/5 rounded-lg flex items-center justify-between gap-3 border border-white/5 hover:border-white/10 transition-colors">
                        <div className="truncate">
                          <div className="text-xs font-display font-bold text-white truncate" style={{ color: s.color }}>{s.name}</div>
                          <div className="text-[9px] font-mono text-gray-500 truncate mt-0.5">{s.url}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSocialForm(s)}
                            className="p-1 text-gray-500 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteSocial(s.name)}
                            className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/15 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* MESSAGES AUDIT */}
                {activeTab === 'messages' && (
                  <div className="text-[10px] font-mono text-gray-500 space-y-1.5 uppercase tracking-wider">
                    <div>System mailbox status: active</div>
                    <div>Total items logged: {messages.length}</div>
                    <div className="w-full h-[1px] bg-white/5 my-2" />
                    <div>All files and data packets are saved directly to local browser sandbox storage.</div>
                  </div>
                )}

                {/* PROJECTS LIST */}
                {activeTab === 'projects' && (
                  <div className="space-y-2">
                    {projects.map((p) => (
                      <div key={p.id} className="p-2.5 bg-white/5 rounded-lg flex items-center justify-between gap-3 border border-white/5 hover:border-white/10 transition-colors">
                        <div className="truncate">
                          <div className="text-xs font-display font-bold text-white truncate">{p.title}</div>
                          <div className="text-[9px] font-mono text-[#00E5FF] uppercase mt-0.5">{p.category}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setProjectForm(p);
                              if (p.tags) setInputTagString(p.tags.join(', '));
                            }}
                            className="p-1 text-gray-500 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(p.id)}
                            className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/15 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* TIMELINE LIST */}
                {activeTab === 'timeline' && (
                  <div className="space-y-2">
                    {timeline.map((t) => (
                      <div key={t.id} className="p-2.5 bg-white/5 rounded-lg flex items-center justify-between gap-3 border border-white/5 hover:border-white/10 transition-colors">
                        <div className="truncate">
                          <div className="text-xs font-display font-bold text-white truncate">{t.title}</div>
                          <div className="text-[9px] font-mono text-[#8B5CF6] uppercase mt-0.5">{t.year} // {t.category}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setTimelineForm(t)}
                            className="p-1 text-gray-500 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTimeline(t.id)}
                            className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/15 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* SKILLS LIST */}
                {activeTab === 'skills' && (
                  <div className="space-y-2">
                    {skills.map((s) => (
                      <div key={s.name} className="p-2.5 bg-white/5 rounded-lg flex items-center justify-between gap-3 border border-white/5 hover:border-white/10 transition-colors">
                        <div className="truncate">
                          <div className="text-xs font-display font-bold text-white truncate">{s.name}</div>
                          <div className="text-[9px] font-mono text-yellow-400 mt-0.5">LVL: {s.level}% // {s.category}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              // Finding skill type and setting form
                              setSkillForm({
                                name: s.name,
                                level: s.level,
                                category: s.category as any,
                                iconName: s.iconName
                              });
                            }}
                            className="p-1 text-gray-500 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteSkill(s.name)}
                            className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/15 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* ACHIEVEMENTS LIST */}
                {activeTab === 'achievements' && (
                  <div className="space-y-2">
                    {achievements.map((a) => (
                      <div key={a.id} className="p-2.5 bg-white/5 rounded-lg flex items-center justify-between gap-3 border border-white/5 hover:border-white/10 transition-colors">
                        <div className="truncate">
                          <div className="text-xs font-display font-bold text-white truncate">{a.title}</div>
                          <div className="text-[9px] font-mono text-emerald-400 uppercase mt-0.5">{a.issuer} // {a.year}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setAchievementForm(a)}
                            className="p-1 text-gray-500 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteAchievement(a.id)}
                            className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/15 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* SERVICES LIST */}
                {activeTab === 'services' && (
                  <div className="space-y-2">
                    {(services || []).map((s) => (
                      <div key={s.id} className="p-2.5 bg-white/5 rounded-lg flex items-center justify-between gap-3 border border-white/5 hover:border-white/10 transition-colors">
                        <div className="truncate">
                          <div className="text-xs font-display font-bold text-white truncate">{s.title}</div>
                          <div className="text-[9px] font-mono text-[#00E5FF] uppercase mt-0.5">{s.iconName} Service Node</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setServiceForm(s)}
                            className="p-1 text-gray-500 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteService(s.id)}
                            className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/15 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* TESTIMONIALS LIST */}
                {activeTab === 'testimonials' && (
                  <div className="space-y-2">
                    {(testimonials || []).map((t) => (
                      <div key={t.id} className="p-2.5 bg-white/5 rounded-lg flex items-center justify-between gap-3 border border-white/5 hover:border-white/10 transition-colors">
                        <div className="truncate">
                          <div className="text-xs font-display font-bold text-white truncate">{t.name}</div>
                          <div className="text-[9px] font-mono text-gray-400 uppercase mt-0.5">{t.role} // {t.company}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setTestimonialForm(t)}
                            className="p-1 text-gray-500 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTestimonial(t.id)}
                            className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/15 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* THEME SETTINGS PREVIEW */}
                {activeTab === 'theme_settings' && (
                  <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-4 font-mono text-[10px] text-gray-400">
                    <div className="text-gray-500 uppercase pb-1 border-b border-white/5 font-bold tracking-widest text-[9px] text-[#8B5CF6]">
                      Live Color Tokens Map
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-center">
                        <span>Theme ID Name:</span>
                        <span className="text-white font-bold">{themeForm.themeName}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Primary Color:</span>
                        <div className="flex items-center gap-1.5 text-white">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: themeForm.primaryColor }}></span>
                          <span>{themeForm.primaryColor}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Secondary Color:</span>
                        <div className="flex items-center gap-1.5 text-white">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: themeForm.secondaryColor }}></span>
                          <span>{themeForm.secondaryColor}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Glow / Accent:</span>
                        <div className="flex items-center gap-1.5 text-white">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: themeForm.accentColor }}></span>
                          <span>{themeForm.accentColor}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Background Tone:</span>
                        <div className="flex items-center gap-1.5 text-white">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: themeForm.background }}></span>
                          <span>{themeForm.background}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SECTIONS LIST */}
                {activeTab === 'sections' && (
                  <div className="space-y-2.5">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 font-mono text-[10px] space-y-2 text-gray-400">
                      <div className="text-gray-500 uppercase pb-1.5 border-b border-white/5 font-bold tracking-widest text-[9px] text-[#00E5FF]">
                        Layout Pipeline Stack
                      </div>
                      {[
                        { key: 'hero', label: '1. HERO HEADER' },
                        { key: 'about', label: '2. ABOUT DISCOVERY' },
                        { key: 'skills', label: '3. SKILLS ENGINE' },
                        { key: 'services', label: '4. SERVICE PORTS' },
                        { key: 'projects', label: '5. PROJECTS GALLERY' },
                        { key: 'testimonials', label: '6. CLIENT ENDORSEMENTS' },
                        { key: 'timeline', label: '7. TIMELINE ARCHIVE' },
                        { key: 'achievements', label: '8. HONORS PANEL' },
                        { key: 'contact', label: '9. CONTACT FORM' },
                        { key: 'musicPlayer', label: '10. BACKGROUND AUDIO' }
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between">
                          <span className={visibleSections[item.key] ? 'text-white font-bold' : 'text-gray-600 line-through'}>
                            {item.label}
                          </span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                            visibleSections[item.key] ? 'bg-cyan-500/15 text-[#00E5FF]' : 'bg-rose-500/10 text-rose-500'
                          }`}>
                            {visibleSections[item.key] ? 'ACTIVE' : 'OFFLINE'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* MUSIC LIST */}
                {activeTab === 'music' && (
                  <div className="space-y-2">
                    {tracks.map((t) => (
                      <div key={t.id} className="p-2.5 bg-white/5 rounded-lg flex items-center justify-between gap-3 border border-white/5 hover:border-white/10 transition-colors">
                        <div className="truncate">
                          <div className="text-xs font-display font-bold text-white truncate">{t.title}</div>
                          <div className="text-[9px] font-mono text-[#00E5FF] uppercase mt-0.5">{t.artist} // {t.duration}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setTrackForm(t)}
                            className="p-1 text-gray-500 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTrack(t.id)}
                            className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/15 rounded-md cursor-pointer shrink-0 transition-colors border-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

            </div>
          </div>
        )}

        {/* Floating Success / Failure Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-2.5 px-4 py-3 rounded-xl border font-mono text-xs uppercase tracking-wider font-semibold shadow-2xl ${
                toast.type === 'success'
                  ? 'bg-[#051c14] border-emerald-500/30 text-emerald-400 shadow-emerald-500/10'
                  : 'bg-[#1e070d] border-rose-500/30 text-rose-400 shadow-rose-500/10'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle className="w-4 h-4 text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 animate-bounce" />
              )}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
