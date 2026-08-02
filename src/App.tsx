import Header from './components/Header'
import ProfileOverview from './components/ProfileOverview'
import FeaturedProjects from './components/FeaturedProjects'
import GitHubReplay from './components/GitHubReplay'
import AchievementsShowcase from './components/AchievementsShowcase'
import TechnicalSkills from './components/TechnicalSkills'
import ResumeViewer from './components/ResumeViewer'
import PersonalHobbies from './components/PersonalHobbies'
import ProfileStats from './components/ProfileStats'
import StatsSection from './components/StatsSection'
import ActivityFeed from './components/ActivityFeed'
import SocialSection from './components/SocialSection'
import Footer from './components/Footer'
import { LanguageProvider } from './contexts/LanguageContext'
import { portfolioConfig } from './config/portfolio.config'
import './styles/App.css'

function App() {
  const backgroundStyle = {
    backgroundImage: `url(${portfolioConfig.personal.banner})`,
  }

  return (
    <LanguageProvider>
      <div className="app" style={backgroundStyle}>
        <Header />
        <main className="container">
          <div className="content-wrapper">
            <div className="main-content">
              <ProfileOverview />
              <FeaturedProjects />
              <GitHubReplay />
              <AchievementsShowcase />
              <TechnicalSkills />
              <ResumeViewer />
              <PersonalHobbies />
            </div>
            <aside className="sidebar">
              <ProfileStats />
              <StatsSection />
              <ActivityFeed />
              <SocialSection />
            </aside>
          </div>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export default App