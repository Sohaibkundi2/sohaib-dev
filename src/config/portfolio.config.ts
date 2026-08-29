import { PortfolioConfig } from '../types'

/**
 * Portfolio Configuration
 *
 * This file contains all your personal information, projects, and settings.
 * Update this file to customize your portfolio.
 */

export const portfolioConfig: PortfolioConfig = {
  // Personal Information
  personal: {
    name: 'Sohaib Khan',
    title: 'Full Stack Developer | MERN | Next.js | React Native | .NET',
    location: 'Islamabad, Pakistan',
    bio: 'Full Stack Developer specializing in MERN Stack, Next.js, React Native, and .NET. Passionate about building scalable web and mobile applications with modern technologies. Currently pursuing a BS in Computer Science with a strong focus on backend engineering, system architecture, and AI-powered applications.',
    email: "sohaibkundi2@gmail.com",
    phone: "03350532352",
    birthday: "1-1-2006",
    banner: '/profile-background.jpg',
    resumeUrl: '/resume.pdf',
    avatar: '/profile-avatar.gif',
  },

  // Social Media Links
  social: {
    github: 'Sohaibkundi2',
    linkedin: "https://www.linkedin.com/in/sohaibkundi2",
    twitter: "https://twitter.com/sohaibkundi2",
    website: 'https://mr-sohaib.vercel.app/',
  },

  // Current Work Status
  workStatus: {
    status: 'available',
    message: 'Open to Internship & Freelance Opportunities',
  },

  // Featured Projects
  featuredProjects: [
    {
      repo: 'foorikhoon',
      demoUrl: "http://98.82.70.84:3000",
      featured: true,
    },
    {
      repo: 'HealthcareCRM',
      demoUrl: "",
      featured: true,
    },
    {
      repo: 'vidTwit',
      demoUrl: "https://my-tube-red.vercel.app/",
      featured: true,
    },
    {
      repo: 'sohaib-mern-10pshine',
      demoUrl: "",
      featured: true,
    },
  ],

  // Achievements & Awards
achievements: [
  {
    id: 1,
    title: 'Academic Excellence',
    description: 'Maintained a perfect 4.0/4.0 CGPA in BS Computer Science',
    icon: '🎓',
    year: 2026,
    unlocked: true,
    rarity: 'legendary',
  },
  {
    id: 2,
    title: '2nd Position Award',
    description: 'Awarded 2nd Position in recognition of outstanding academic performance',
    icon: '🥈',
    year: 2026,
    unlocked: true,
    rarity: 'epic',
  },
  {
    id: 3,
    title: "Prime Minister's Youth Laptop Scheme",
    description: 'Received a merit-based laptop under the PM Youth Laptop Scheme in recognition of academic performance and eligibility',
    icon: '💻',
    year: 2026,
    unlocked: true,
    rarity: 'epic',
  },
  {
    id: 4,
    title: 'GitHub Foundations',
    description: 'Earned the GitHub Foundations Certification',
    icon: '🐙',
    year: 2026,
    unlocked: true,
    rarity: 'rare',
  },
  {
    id: 5,
    title: 'ForiKhoon',
    description: 'Designed and developed an AI-powered Emergency Blood Donation Platform as a Final Year Project',
    icon: '🩸',
    year: 2026,
    unlocked: true,
    rarity: 'legendary',
  },
  {
    id: 6,
    title: 'Full Stack Developer',
    description: 'Building modern web and mobile applications with MERN, Next.js, React Native, and .NET',
    icon: '🚀',
    year: 2026,
    unlocked: true,
    rarity: 'epic',
  },
],

  // Personal Hobbies & Interests
// Personal Hobbies & Interests
hobbies: [
  {
    id: 1,
    title: 'Coding',
    description: 'Building full-stack web and mobile applications, experimenting with new technologies, and solving real-world problems.',
    icon: '💻',
    status: 'Daily'
  },
  {
    id: 2,
    title: 'Chai & Coding',
    description: 'Nothing beats a productive coding session with a hot cup of chai.',
    icon: '☕',
  },
  {
    id: 3,
    title: 'Open Source',
    description: 'Contributing to projects, exploring GitHub repositories, and learning from the developer community.',
    icon: '🌍',
  },
  {
    id: 4,
    title: 'UI/UX Design',
    description: 'Designing clean, modern interfaces and creating smooth user experiences.',
    icon: '🎨',
  },
  {
    id: 5,
    title: 'Problem Solving',
    description: 'Enjoy solving DSA challenges, debugging complex issues, and optimizing applications.',
    icon: '🧩',
  },
  {
    id: 6,
    title: 'Learning New Tech',
    description: 'Exploring new frameworks, cloud technologies, AI, and software architecture.',
    icon: '🚀',
    status: 'Always Learning'
  },
  {
    id: 7,
    title: 'Tech Content',
    description: 'Watching conference talks, tutorials, and reading articles about software engineering.',
    icon: '📺',
  },
  {
  id: 8,
  title: 'Night Coding',
  description: 'Most productive after sunset, turning late-night ideas into clean code and finished projects.',
  icon: '🌙',
  status: 'Late Night Sessions',
}
],

  // Technical Skills
  technicalSkills: {
    'Languages & Frameworks': [
      'JavaScript (ES6+)',
      'TypeScript',
      'C#',
      'Python',
      'Node.js',
      'Express.js',
      'React',
      'Next.js',
      'React Native',
      'Expo',
      'ASP.NET Core MVC',
      '.NET',
      'Entity Framework Core',
      'Flask',
    ],

    'Front-end & UI': [
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'Framer Motion',
      'Leaflet.js',
      'React Leaflet',
      'Vite',
      'Zustand',
      'TanStack Query',
      'TanStack Router',
      'Redux Toolkit',
    ],

    Database: [
      'MongoDB',
      'PostgreSQL',
      'SQL Server',
      'Prisma ORM',
      'Mongoose',
    ],

    'Authentication & Security': [
      'JWT',
      'bcryptjs',
      'Role-Based Access Control (RBAC)',
      'Expo SecureStore',
    ],

    'Cloud & Deployment': [
      'Vercel',
      'Render',
      'Railway',
      'Neon PostgreSQL',
      'Docker',
      'Docker Compose',
    ],

    'Tools & Platforms': [
      'Git',
      'GitHub',
      'VS Code',
      'Visual Studio',
      'Postman',
      'Cloudinary',
      'Axios',
      'node-cron',
      'Day.js',
    ],

    'Mobile Development': [
      'React Native',
      'Expo Router',
      'Expo Push Notifications',
      'AsyncStorage',
      'NetInfo',
      'Offline-First Architecture',
    ],

    'Software Architecture': [
      'REST APIs',
      'MVC Architecture',
      'Client-Server Architecture',
      'Microservices',
      'AI Integration',
      'Geolocation Systems',
      'Background Jobs',
      'Responsive Design',
    ],

    Practices: [
      'Git Workflow',
      'Agile Development',
      'Clean Code',
      'CRUD Operations',
      'API Design',
      'Authentication & Authorization',
      'Database Design',
      'Performance Optimization',
    ],
  },

  // Display Settings
  testimonials: [
    {
      id: 1,
      name: 'Junaid Khan',
      role: 'Senior Software Engineer & Project Manager',
      company: 'JSDigitalSol',
      image: '/junaid.png',
      linkedin: 'https://www.linkedin.com/in/sohaibkundi2/',
      content:
        'Sohaib consistently demonstrated excellent performance in Programming, Database Systems, and Web Technologies. His technical skills, creativity, and commitment made a strong impression on me. I believe he would be a valuable addition to any software engineering team.',
    },
  ],

  showTestimonials: true,


  showAllRepos: true,
}

// Helper function to calculate years of experience
export const getYearsOfExperience = (): number => {
  const startYear = 2023
  const currentYear = new Date().getFullYear()
  return currentYear - startYear
}

// Helper function to get work status display
export const getWorkStatusConfig = (status: string) => {
  const statusConfig = {
    available: {
      badge: 'online',
      text: 'Available for Work',
      color: '#a4d007',
    },
    employed: {
      badge: 'busy',
      text: 'Currently Employed',
      color: '#f39c12',
    },
    away: {
      badge: 'away',
      text: 'Away',
      color: '#95a5a6',
    },
    busy: {
      badge: 'busy',
      text: 'Busy',
      color: '#e74c3c',
    },
  }

  return statusConfig[status as keyof typeof statusConfig] || statusConfig.available
}

// Helper function to calculate age
export const getAge = (): number => {
  if (!portfolioConfig.personal.birthday) return 0

  const birthday = new Date(portfolioConfig.personal.birthday)
  const today = new Date()

  let age = today.getFullYear() - birthday.getFullYear()
  const monthDiff = today.getMonth() - birthday.getMonth()

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthday.getDate())
  ) {
    age--
  }

  return age
}

export default portfolioConfig