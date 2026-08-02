
# Muhammad Sohaib Khan — Developer Portfolio

An interactive developer portfolio built with React, TypeScript, and Vite. Pulls live data from the GitHub API to showcase projects, activity, and stats, alongside a real achievements section, technical skills, and an embedded resume viewer.

![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646cff?style=for-the-badge&logo=vite)

## ✨ Features

### 🌐 Multi-Language Support
- Switch between **English**, **اردو (Urdu)**, **Emoji Only**, and **Binary**
- Language preference persists across sessions via LocalStorage
- All navigation, headers, buttons, and labels translate dynamically
- Change it from the account dropdown in the top-right of the header

### 📊 Live GitHub Integration
- **Featured Projects**: pulls live stars, forks, description, and tech stack for each configured repo
- **GitHub Replay**: a year-in-code carousel — commits, top languages, stars/forks earned, productivity patterns, collaboration stats, and a contribution heatmap, with a year selector
- **GitHub Stats**: animated counters for total projects, stars, and forks, plus a language breakdown donut chart
- **Activity Feed**: recent GitHub activity (commits, PRs, stars, forks) with a 12-week contribution heatmap
- Responses are cached in LocalStorage for an hour to avoid hitting GitHub's rate limits

### 🎯 Key Sections
1. **Header** — navigation, language switcher, account menu
2. **Profile Overview** — name, title, location, bio
3. **Featured Projects** — live GitHub repo cards with demo links
4. **GitHub Replay** — annual stats carousel
5. **Achievement Showcase** — real accomplishments (certifications, awards, milestones)
6. **Technical Skills** — categorized skill tags
7. **Resume Viewer** — embedded PDF with expand/collapse and download
8. **Personal Hobbies** — interests outside of code
9. **Developer Stats** — repos, followers, stars, years of experience
10. **GitHub Stats** — animated counters and language chart
11. **Activity Feed** — recent activity and contribution heatmap
12. **Social & Contact** — GitHub, LinkedIn, email, and recommendations

## 🛠️ Tech Stack

- **React 19** with hooks and Context API (for language switching)
- **TypeScript**
- **Vite** — build tool and dev server
- **CSS3** — custom properties and animations
- **GitHub REST API** — live profile, repo, and activity data
- **LocalStorage** — caches API responses and stores language preference

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/Sohaibkundi2/sohaib-khan-portfolio.git
cd sohaib-khan-portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure your info**

   Edit `src/config/portfolio.config.ts`:
   ```typescript
   export const portfolioConfig = {
     personal: {
       name: 'Your Name',
       title: 'Your Title',
       email: 'your.email@example.com',
       // ... more settings
     },
     social: {
       github: 'your-github-username',
       linkedin: 'https://linkedin.com/in/your-profile',
     },
     // ... more configuration
   }
   ```

4. **Add your assets to `public/`**
   - `profile-avatar.gif` — avatar image
   - `profile-background.jpg` — background image
   - `resume.pdf` — your resume

5. **Run the dev server**
```bash
npm run dev
```

Visit `http://localhost:5173` to view it locally.

## 🚀 Deployment

### Vercel (recommended)
1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Build command: `npm run build`, output directory: `dist`
4. Deploy

### GitHub Pages
1. Set your repo name as the base path in `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/your-repo-name/',
})
```
2. Build and deploy:
```bash
npm run build
npm run deploy
```

## ⚙️ Configuration

All personal content lives in `src/config/portfolio.config.ts`:

```typescript
export const portfolioConfig = {
  personal: {
    name: 'Your Name',
    title: 'Your Title',
    location: 'Your Location',
    email: 'your.email@example.com',
    banner: '/profile-background.jpg',
    avatar: '/profile-avatar.gif',
  },

  featuredProjects: [
    {
      repo: 'your-repo-name',
      demoUrl: 'https://demo-url.com',
      featured: true,
    },
  ],

  achievements: [
    {
      title: 'Your Achievement',
      description: 'Description',
      icon: '🏆',
      year: 2024,
      unlocked: true,
      rarity: 'legendary', // 'common' | 'rare' | 'epic' | 'legendary'
    },
  ],

  technicalSkills: {
    'Languages & Frameworks': ['TypeScript', 'React', 'Node.js'],
    'Front-end & UI': ['Tailwind CSS', 'Framer Motion'],
    // ... more categories
  },
}
```

### Adding a language
Translations live in `src/locales/translations.ts`. Add a new key to the `Language` type in `src/services/languageService.ts`, then add a matching translation object in `translations.ts` covering every key in the `Translations` interface. Add the option to the language submenu in `src/components/Header.tsx`.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Muhammad Sohaib Khan**
- GitHub: [@Sohaibkundi2](https://github.com/Sohaibkundi2)
- LinkedIn: [Sohaib Khan](https://www.linkedin.com/in/sohaibkundi2)
- Website: [sohaibkhan.me](https://sohaibkhan.me)
- Email: sohaibkundi2@gmail.com

---

⭐ Star this repository if you found it helpful!
