import { PortfolioData } from './types';

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: 'Aarav Malik',
    title: 'Full-Stack Developer & AI Enthusiast',
    subtitle: 'Hi, I\'m',
    bio: 'I\'m a passionate developer who loves crafting digital experiences that blend creativity with technology. From building AI-powered apps to composing music and designing stunning visuals — I create worlds where technology meets art.',
    resumeUrl: '#',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600',
    stats: [
      { label: 'Projects Done', value: '12', suffix: '+' },
      { label: 'Years Exp.', value: '3', suffix: '+' },
      { label: 'Tracks Made', value: '8', suffix: '+' },
      { label: 'Automations', value: '45', suffix: '+' },
    ]
  },
  projects: [
    {
      id: 'ai-content-studio',
      title: 'AI Content Studio',
      description: 'An AI-powered content creation portal for generating blog outlines, realistic images, and copy variations using fine-tuned Gemini models.',
      category: 'AI',
      tags: ['React', 'Gemini API', 'Node.js', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      isFeatured: true,
      isLive: true,
      stats: [{ label: 'Generations', value: '5K+' }, { label: 'Response Time', value: '<400ms' }]
    },
    {
      id: 'echoes-music',
      title: 'Echoes Music Player',
      description: 'A futuristic web music player with customizable spectrum visualizers, dynamic playlists, and immersive synth effects.',
      category: 'Music',
      tags: ['React', 'Tailwind', 'Web Audio API'],
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      isFeatured: true,
      isLive: true,
      stats: [{ label: 'Audio Quality', value: '320kbps' }, { label: 'Visualizer', value: '64-Bins' }]
    },
    {
      id: 'workflow-automation',
      title: 'Workflow Automation Hub',
      description: 'Automated notification pipelines and social media aggregators that run serverless webhooks and AI analysis routers.',
      category: 'Automation',
      tags: ['n8n', 'Python', 'Webhooks', 'Cloud Tasks'],
      image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&q=80&w=800',
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      isFeatured: false,
      isLive: true,
      stats: [{ label: 'Executions', value: '250K/mo' }, { label: 'Time Saved', value: '80 hrs/mo' }]
    },
    {
      id: 'personal-portfolio',
      title: 'Cyber 3D Portfolio',
      description: 'A cinematic high-fidelity portfolio website showcasing parallax galaxy orbits, mobile gyroscope tracking, and visualizers.',
      category: 'Web',
      tags: ['React', 'Framer Motion', 'Tailwind', 'Canvas'],
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800',
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      isFeatured: false,
      isLive: true,
      stats: [{ label: 'Render Rate', value: '60fps' }, { label: 'Interactions', value: 'Dynamic' }]
    }
  ],
  skills: [
    { name: 'React.js', category: 'Web', level: 90, iconName: 'React' },
    { name: 'Next.js', category: 'Web', level: 85, iconName: 'Next' },
    { name: 'TypeScript', category: 'Web', level: 85, iconName: 'TypeScript' },
    { name: 'Gemini AI API', category: 'AI/ML', level: 80, iconName: 'Brain' },
    { name: 'Sound Engineering', category: 'Music', level: 75, iconName: 'Music' },
    { name: 'Automation (n8n)', category: 'Automation', level: 75, iconName: 'Workflow' }
  ],
  timeline: [
    {
      id: 'tl-1',
      year: '2023',
      category: 'Project',
      title: 'Launched Echoes Player',
      subtitle: 'Audio Engineering Landmark',
      description: 'Designed my first real-time Web Audio spectrum analyzer, earning global design features.',
      points: ['Custom 64-frequency node analysis', 'Lagless rendering inside React', 'Fluid responsive layout integration'],
      iconName: 'Code'
    },
    {
      id: 'tl-2',
      year: '2024',
      category: 'Achievement',
      title: 'Product Hunt Top 5',
      subtitle: 'AI Content Studio Milestone',
      description: 'Received outstanding honors and ranked as a top product of the week on Product Hunt.',
      points: ['Reached 5,000 active generations', 'Secured initial agency clients', 'Integrated advanced LLM nodes'],
      iconName: 'Award'
    },
    {
      id: 'tl-3',
      year: '2025',
      category: 'Future',
      title: 'Startup Scaling',
      subtitle: 'SaaS Platform Development',
      description: 'Scaling edge automations and highly optimized interactive creative experiences for founders.',
      points: ['Goal: Scale n8n orchestration layers', 'Optimize AI models serverless', 'Build modular design blocks'],
      iconName: 'TrendingUp'
    }
  ],
  achievements: [
    {
      id: 'ac-1',
      title: 'Advanced React Architecture',
      category: 'Certificate',
      issuer: 'Coursera & Industry Leaders',
      year: '2023',
      description: 'Validated advanced state trees, performance tuning, and design pattern implementation.',
      iconName: 'FileCheck2',
      highlight: 'Certified Architect'
    },
    {
      id: 'ac-2',
      title: 'Best AI Integration Honor',
      category: 'Award',
      issuer: 'National Innovators Hackathon',
      year: '2024',
      description: 'Recognized for creating an automated emergency router using multi-modal models.',
      iconName: 'Trophy',
      highlight: 'First Place Winner'
    },
    {
      id: 'ac-3',
      title: 'Creative UI Recognition',
      category: 'Recognition',
      issuer: 'Aesthetic Web Feature',
      year: '2024',
      description: 'Honored for responsive creative engineering and high-performance Web Audio canvases.',
      iconName: 'Sparkles',
      highlight: 'Featured Developer'
    }
  ],
  socialLinks: [
    { id: 'sl-1', name: 'GitHub', url: 'https://github.com', iconName: 'Github', color: '#ffffff', glowColor: 'rgba(255,255,255,0.4)' },
    { id: 'sl-2', name: 'LinkedIn', url: 'https://linkedin.com', iconName: 'Linkedin', color: '#0077b5', glowColor: 'rgba(0,119,181,0.4)' },
    { id: 'sl-3', name: 'Instagram', url: 'https://instagram.com', iconName: 'Instagram', color: '#e1306c', glowColor: 'rgba(225,48,108,0.4)' },
    { id: 'sl-4', name: 'X (Twitter)', url: 'https://x.com', iconName: 'Twitter', color: '#ffffff', glowColor: 'rgba(255,255,255,0.3)' }
  ],
  services: [
    { id: 'svc-1', title: 'AI Integration & Agents', description: 'Integrating LLMs, prompt engineering, agentic workflows, and semantic search directly into your existing tools.', iconName: 'Brain' },
    { id: 'svc-2', title: 'Full-Stack Web Applications', description: 'Building fast, robust, and responsive web platforms utilizing modern reactive frameworks and clean architectures.', iconName: 'Code' },
    { id: 'svc-3', title: 'Workflow Automation', description: 'Connecting APIs, automating repetitive processes, and engineering background tasks to maximize business output.', iconName: 'Cpu' },
    { id: 'svc-4', title: 'Creative Audio Engineering', description: 'Designing high-fidelity Web Audio interfaces, interactive music synthesizers, and immersive soundtrack integrations.', iconName: 'Music' }
  ],
  testimonials: [
    { id: 'test-1', name: 'Sarah Jenkins', role: 'CTO', company: 'InvenTech', content: 'Aarav is an absolute marvel. He delivered a flawless full-stack AI integration that instantly automated 80% of our operations.', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
    { id: 'test-2', name: 'Devon Patel', role: 'Creative Director', company: 'StudioNebula', content: 'His grasp of web aesthetics and interactive soundscapes is unmatched. He turned our simple site into an immersive experience.', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' }
  ]
};
