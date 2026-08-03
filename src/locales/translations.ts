import { Language } from '../services/languageService'

export interface Translations {
  // Header Navigation
  profile: string
  projects: string
  contact: string
  skills: string
  info: string
  portfolioTitle: string

  // Profile Section
  developerLevel: string
  yearsOfExperience: string
  repositories: string
  followers: string
  totalStars: string
  achievements: string
  workStatus: string
  profileDescription: string

  // Sections
  recentActivity: string
  contributions: string
  viewAllActivity: string
  featuredProjects: string
  achievementShowcase: string
  personalHobbies: string
  technicalSkills: string
  connectWithMe: string
  githubFollowers: string

  // Buttons
  viewResume: string
  viewAll: string
  sendMessage: string

  // Stats
  level: string
  developer: string

  // Common
  loading: string
  more: string
  less: string

  // Modal tabs
  allTab: string
  unlockedTab: string
  lockedTab: string

  // Footer
  footerQuickLinks: string
  footerAbout: string
  footerTagline: string
  footerCopyright: string
  footerMadeWith: string

  // GitHub Replay
  replayTitle: string
  replayLoading: string
  replayError: string
  replayOverviewTitle: string
  replayOverviewCommits: string
  replayOverviewMostActiveMonth: string
  replayOverviewLongestStreak: string
  replayOverviewDaysCoded: string
  replayLanguageTitle: string
  replayLanguageSubtitle: string
  replayImpactTitle: string
  replayImpactStarsEarned: string
  replayImpactForks: string
  replayImpactReposCreated: string
  replayImpactTopRepo: string
  replayProductivityTitle: string
  replayProductivityMostProductiveDay: string
  replayProductivityPeakHour: string
  replayProductivityNightOwl: string
  replayProductivityWeekendWarrior: string
  replayCollaborationTitle: string
  replayCollaborationPrsCreated: string
  replayCollaborationPrsMerged: string
  replayCollaborationIssuesClosed: string
  replayCollaborationTopCollabRepo: string
  replayGrowthTitle: string
  replayGrowthFollowers: string
  replayGrowthTotalRepos: string
  replayGrowthContributionGraph: string
  replayGrowthFooter: string
}

export const translations: Record<Language, Translations> = {
  english: {
    profile: 'Profile',
    projects: 'Projects',
    contact: 'Contact',
    skills: 'Skills',
    info: 'Info',
    portfolioTitle: "SOHAIB'S PORTFOLIO",

    developerLevel: 'Developer Level',
    yearsOfExperience: 'Years of Experience',
    repositories: 'Repositories',
    followers: 'Followers',
    totalStars: 'Total Stars',
    achievements: 'Achievements',
    workStatus: 'Open to Internship & Freelance Opportunities',
    profileDescription: "Full Stack Developer specializing in MERN Stack, Next.js, React Native, and .NET. Passionate about building scalable web and mobile applications with modern technologies.\n\nCurrently pursuing a BS in Computer Science with a strong focus on backend engineering, system architecture, and AI-powered applications.",

    recentActivity: 'Recent Activity',
    contributions: 'contributions in last 12 weeks',
    viewAllActivity: 'View all activity on GitHub',
    featuredProjects: 'Featured Projects',
    achievementShowcase: 'Achievement Showcase',
    personalHobbies: 'Personal Hobbies & Interests',
    technicalSkills: 'Technical Skills',
    connectWithMe: 'Connect With Me',
    githubFollowers: 'GitHub Followers',

    viewResume: 'View Resume',
    viewAll: 'View All',
    sendMessage: 'Send Message',

    level: 'Level',
    developer: 'Developer',

    loading: 'Loading...',
    more: 'More',
    less: 'Less',

    allTab: 'All',
    unlockedTab: 'Unlocked',
    lockedTab: 'Locked',

    footerQuickLinks: 'Quick Links',
    footerAbout: 'About',
    footerTagline: 'Full stack developer portfolio showcasing projects and achievements',
    footerCopyright: '© 2026 Muhammad Sohaib Khan. All rights reserved.',
    footerMadeWith: 'Built with React & TypeScript',

    replayTitle: 'Recent Activity Snapshot',
    replayLoading: 'Loading your activity...',
    replayError: 'Unable to load activity stats',
    replayOverviewTitle: 'Recent Activity Overview',
    replayOverviewCommits: 'Total Commits',
    replayOverviewMostActiveMonth: 'Most Active Month',
    replayOverviewLongestStreak: 'Longest Streak',
    replayOverviewDaysCoded: 'Days Coded',
    replayLanguageTitle: 'Language Mastery',
    replayLanguageSubtitle: "You're a {language} wizard!",
    replayImpactTitle: 'Your Impact',
    replayImpactStarsEarned: 'Stars Earned',
    replayImpactForks: 'Forks Gained',
    replayImpactReposCreated: 'Repos Created',
    replayImpactTopRepo: 'Top Starred Repository',
    replayProductivityTitle: 'Productivity Patterns',
    replayProductivityMostProductiveDay: 'Most Productive Day',
    replayProductivityPeakHour: 'Peak Coding Hour',
    replayProductivityNightOwl: 'Night Owl',
    replayProductivityWeekendWarrior: 'Weekend Warrior',
    replayCollaborationTitle: 'Collaboration Stats',
    replayCollaborationPrsCreated: 'PRs Created',
    replayCollaborationPrsMerged: 'PRs Merged',
    replayCollaborationIssuesClosed: 'Issues Closed',
    replayCollaborationTopCollabRepo: 'Most Collaborated',
    replayGrowthTitle: 'Your Growth Story',
    replayGrowthFollowers: 'Followers',
    replayGrowthTotalRepos: 'Total Repositories',
    replayGrowthContributionGraph: 'Contribution Heatmap',
    replayGrowthFooter: 'That\'s your GitHub activity at a glance!'
  },

  urdu: {
    profile: 'پروفائل',
    projects: 'پراجیکٹس',
    contact: 'رابطہ',
    skills: 'مہارتیں',
    info: 'معلومات',
    portfolioTitle: 'سہیل کا پورٹ فولیو',

    developerLevel: 'ڈیولپر لیول',
    yearsOfExperience: 'سالوں کا تجربہ',
    repositories: 'ریپوزیٹریز',
    followers: 'فالوورز',
    totalStars: 'کل اسٹارز',
    achievements: 'کامیابیاں',
    workStatus: 'انٹرن شپ اور فری لانس کے مواقع کے لیے دستیاب',
    profileDescription: 'فل اسٹیک ڈیولپر جو MERN اسٹیک، Next.js، React Native، اور .NET میں مہارت رکھتا ہے۔ جدید ٹیکنالوجیز کے ساتھ اسکیل ایبل ویب اور موبائل ایپلیکیشنز بنانے کا شوقین۔\n\nفی الحال کمپیوٹر سائنس میں بی ایس کر رہا ہوں، بیک اینڈ انجینئرنگ، سسٹم آرکیٹیکچر اور AI پر مبنی ایپلیکیشنز پر خاص توجہ کے ساتھ۔',

    recentActivity: 'حالیہ سرگرمی',
    contributions: 'پچھلے 12 ہفتوں میں شراکتیں',
    viewAllActivity: 'گٹ ہب پر تمام سرگرمی دیکھیں',
    featuredProjects: 'نمایاں پراجیکٹس',
    achievementShowcase: 'کامیابیوں کی نمائش',
    personalHobbies: 'ذاتی مشاغل اور دلچسپیاں',
    technicalSkills: 'تکنیکی مہارتیں',
    connectWithMe: 'مجھ سے رابطہ کریں',
    githubFollowers: 'گٹ ہب فالوورز',

    viewResume: 'ریزیومے دیکھیں',
    viewAll: 'سب دیکھیں',
    sendMessage: 'پیغام بھیجیں',

    level: 'لیول',
    developer: 'ڈیولپر',

    loading: 'لوڈ ہو رہا ہے...',
    more: 'مزید',
    less: 'کم',

    allTab: 'تمام',
    unlockedTab: 'کھلے ہوئے',
    lockedTab: 'بند',

    footerQuickLinks: 'فوری لنکس',
    footerAbout: 'تعارف',
    footerTagline: 'فل اسٹیک ڈیولپر کا پورٹ فولیو، پراجیکٹس اور کامیابیوں کی نمائش',
    footerCopyright: '© 2026 محمد سہیل خان۔ جملہ حقوق محفوظ ہیں۔',
    footerMadeWith: 'React اور TypeScript کے ساتھ تیار کیا گیا',

    replayTitle: 'حالیہ سرگرمی کا خلاصہ',
    replayLoading: 'آپ کی سرگرمی لوڈ ہو رہی ہے...',
    replayError: 'سرگرمی کے اعداد و شمار لوڈ نہیں ہو سکے',
    replayOverviewTitle: 'حالیہ سرگرمی کا جائزہ',
    replayOverviewCommits: 'کل کمٹس',
    replayOverviewMostActiveMonth: 'سب سے زیادہ فعال مہینہ',
    replayOverviewLongestStreak: 'طویل ترین سلسلہ',
    replayOverviewDaysCoded: 'کوڈنگ کے دن',
    replayLanguageTitle: 'زبان میں مہارت',
    replayLanguageSubtitle: 'آپ {language} کے ماہر ہیں!',
    replayImpactTitle: 'آپ کا اثر',
    replayImpactStarsEarned: 'حاصل کردہ اسٹارز',
    replayImpactForks: 'حاصل کردہ فورکس',
    replayImpactReposCreated: 'بنائی گئی ریپوز',
    replayImpactTopRepo: 'سب سے زیادہ اسٹار والی ریپو',
    replayProductivityTitle: 'کارکردگی کے انداز',
    replayProductivityMostProductiveDay: 'سب سے زیادہ فعال دن',
    replayProductivityPeakHour: 'عروج کی کوڈنگ کا وقت',
    replayProductivityNightOwl: 'رات کا کام کرنے والا',
    replayProductivityWeekendWarrior: 'ویک اینڈ ورکر',
    replayCollaborationTitle: 'تعاون کے اعداد و شمار',
    replayCollaborationPrsCreated: 'بنائی گئی PRs',
    replayCollaborationPrsMerged: 'ضم شدہ PRs',
    replayCollaborationIssuesClosed: 'بند کیے گئے مسائل',
    replayCollaborationTopCollabRepo: 'سب سے زیادہ تعاون والی ریپو',
    replayGrowthTitle: 'آپ کی ترقی کی کہانی',
    replayGrowthFollowers: 'فالوورز',
    replayGrowthTotalRepos: 'کل ریپوزیٹریز',
    replayGrowthContributionGraph: 'شراکت کا ہیٹ میپ',
    replayGrowthFooter: 'یہ ہے آپ کی گٹ ہب سرگرمی ایک نظر میں!'
  },

  emoji: {
    profile: '👤',
    projects: '💼',
    contact: '📧',
    skills: '🎯',
    info: 'ℹ️',
    portfolioTitle: '🎨 SOHAIB 🚀',

    developerLevel: '👨‍💻 📊',
    yearsOfExperience: '📅 ⏳',
    repositories: '📦',
    followers: '👥',
    totalStars: '⭐',
    achievements: '🏆',
    workStatus: '💼 ✅',
    profileDescription: '🇵🇰 👨‍💻 MERN 💻 Next.js React Native .NET 🚀',

    recentActivity: '⚡ 📋',
    contributions: '🎯',
    viewAllActivity: '👀 📊',
    featuredProjects: '⭐ 💼',
    achievementShowcase: '🏆 ✨',
    personalHobbies: '🎮 🎨 ⚽',
    technicalSkills: '💻 🛠️',
    connectWithMe: '🤝 📱',
    githubFollowers: '👥 💻',

    viewResume: '📄 👀',
    viewAll: '👀 ✨',
    sendMessage: '📨 ✉️',

    level: '📈',
    developer: '👨‍💻',

    loading: '⏳...',
    more: '➕',
    less: '➖',

    allTab: '📊',
    unlockedTab: '✅',
    lockedTab: '🔒',

    footerQuickLinks: '⚡ 🔗',
    footerAbout: 'ℹ️ 👨‍💻',
    footerTagline: '💻 🎨 ⭐',
    footerCopyright: '© 2026 👨‍💻 ✨',
    footerMadeWith: '❤️ ⚛️',

    replayTitle: '🔄 📊',
    replayLoading: '⏳ 📊...',
    replayError: '❌ 📊',
    replayOverviewTitle: '📅 💻 🎯',
    replayOverviewCommits: '📝 ✅',
    replayOverviewMostActiveMonth: '🔥 📅',
    replayOverviewLongestStreak: '🏃 🔥',
    replayOverviewDaysCoded: '📆 💻',
    replayLanguageTitle: '💻 🎯',
    replayLanguageSubtitle: '🧙 {language} ⭐',
    replayImpactTitle: '💥 📊',
    replayImpactStarsEarned: '⭐ 📈',
    replayImpactForks: '🍴 📈',
    replayImpactReposCreated: '📦 ➕',
    replayImpactTopRepo: '🏆 📦',
    replayProductivityTitle: '⏰ 📊',
    replayProductivityMostProductiveDay: '🔥 📅',
    replayProductivityPeakHour: '⏰ 🎯',
    replayProductivityNightOwl: '🌙 🦉',
    replayProductivityWeekendWarrior: '🏖️ ⚔️',
    replayCollaborationTitle: '🤝 📊',
    replayCollaborationPrsCreated: '🔀 ➕',
    replayCollaborationPrsMerged: '✅ 🔀',
    replayCollaborationIssuesClosed: '✅ 🐛',
    replayCollaborationTopCollabRepo: '🏆 🤝',
    replayGrowthTitle: '📈 🌟',
    replayGrowthFollowers: '👥 📈',
    replayGrowthTotalRepos: '📦 📊',
    replayGrowthContributionGraph: '🟩 📊',
    replayGrowthFooter: '🎉 {year} 💻 ✨'
  },

  binary: {
    profile: '01010000 01110010 01101111',
    projects: '01010000 01110010 01101111 01101010',
    contact: '01000011 01101111 01101110',
    skills: '01010011 01101011 01101001',
    info: '01001001 01101110 01100110',
    portfolioTitle: '01010011 01001111 01001000 01000001 01001001 01000010',

    developerLevel: '01000100 01100101 01110110',
    yearsOfExperience: '01011001 01100101 01100001',
    repositories: '01010010 01100101 01110000',
    followers: '01000110 01101111 01101100',
    totalStars: '01010011 01110100 01100001',
    achievements: '01000001 01100011 01101000',
    workStatus: '01000001 01110110 01100001 01101001 01101100 01100001 01100010 01101100 01100101',
    profileDescription: '01000100 01100101 01110110 01100101 01101100 01101111 01110000 01100101 01110010...',

    recentActivity: '01000001 01100011 01110100',
    contributions: '01100011 01101111 01101110 01110100',
    viewAllActivity: '01110110 01101001 01100101 01110111',
    featuredProjects: '01000110 01100101 01100001 01110100',
    achievementShowcase: '01000001 01100011 01101000 01101001',
    personalHobbies: '01001000 01101111 01100010 01100010',
    technicalSkills: '01010100 01100101 01100011 01101000',
    connectWithMe: '01000011 01101111 01101110 01101110',
    githubFollowers: '01000111 01101001 01110100 01001000',

    viewResume: '01010010 01100101 01110011',
    viewAll: '01000001 01101100 01101100',
    sendMessage: '01001101 01110011 01100111',

    level: '01001100 01110110 01101100',
    developer: '01000100 01100101 01110110',

    loading: '01001100 01101111 01100001 01100100',
    more: '01001101 01101111 01110010 01100101',
    less: '01001100 01100101 01110011 01110011',

    allTab: '01000001 01101100 01101100',
    unlockedTab: '01010101 01101110 01101100',
    lockedTab: '01001100 01101111 01100011 01101011',

    footerQuickLinks: '01010001 01110101 01101001 01100011 01101011',
    footerAbout: '01000001 01100010 01101111 01110101 01110100',
    footerTagline: '01010011 01110100 01100101 01100001 01101101...',
    footerCopyright: '00101110 00101110 00101110',
    footerMadeWith: '01001101 01100001 01100100 01100101',

    replayTitle: '01010010 01100101 01110000 01101100 01100001 01111001',
    replayLoading: '01001100 01101111 01100001 01100100...',
    replayError: '01000101 01110010 01110010 01101111 01110010',
    replayOverviewTitle: '01011001 01100101 01100001 01110010',
    replayOverviewCommits: '01000011 01101111 01101101 01101101',
    replayOverviewMostActiveMonth: '01001101 01101111 01101110 01110100 01101000',
    replayOverviewLongestStreak: '01010011 01110100 01110010 01100101 01100001 01101011',
    replayOverviewDaysCoded: '01000100 01100001 01111001 01110011',
    replayLanguageTitle: '01001100 01100001 01101110 01100111',
    replayLanguageSubtitle: '01010111 01101001 01111010 01100001 01110010 01100100',
    replayImpactTitle: '01001001 01101101 01110000 01100001 01100011 01110100',
    replayImpactStarsEarned: '01010011 01110100 01100001 01110010 01110011',
    replayImpactForks: '01000110 01101111 01110010 01101011 01110011',
    replayImpactReposCreated: '01010010 01100101 01110000 01101111 01110011',
    replayImpactTopRepo: '01010100 01101111 01110000',
    replayProductivityTitle: '01010000 01110010 01101111 01100100',
    replayProductivityMostProductiveDay: '01000100 01100001 01111001',
    replayProductivityPeakHour: '01001000 01101111 01110101 01110010',
    replayProductivityNightOwl: '01001110 01101001 01100111 01101000 01110100',
    replayProductivityWeekendWarrior: '01010111 01100101 01100101 01101011 01100101 01101110 01100100',
    replayCollaborationTitle: '01000011 01101111 01101100 01101100 01100001 01100010',
    replayCollaborationPrsCreated: '01010000 01010010 01110011',
    replayCollaborationPrsMerged: '01001101 01100101 01110010 01100111 01100101 01100100',
    replayCollaborationIssuesClosed: '01001001 01110011 01110011 01110101 01100101 01110011',
    replayCollaborationTopCollabRepo: '01010100 01101111 01110000 01010010 01100101 01110000 01101111',
    replayGrowthTitle: '01000111 01110010 01101111 01110111 01110100 01101000',
    replayGrowthFollowers: '01000110 01101111 01101100 01101100 01101111 01110111',
    replayGrowthTotalRepos: '01010010 01100101 01110000 01101111 01110011',
    replayGrowthContributionGraph: '01001000 01100101 01100001 01110100 01101101 01100001 01110000',
    replayGrowthFooter: '01011001 01100101 01100001 01110010 00100001'
  }
}

export function getTranslation(language: Language): Translations {
  return translations[language] || translations.english
}