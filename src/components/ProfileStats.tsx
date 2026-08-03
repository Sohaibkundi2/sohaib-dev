import { useState, useEffect } from 'react'
import './ProfileStats.css'
import { getYearsOfExperience, portfolioConfig, getWorkStatusConfig } from '../config/portfolio.config'
import { fetchUserProfile, getStats } from '../services/github'
import { useLanguage } from '../contexts/LanguageContext'

function ProfileStats() {
  const [repos, setRepos] = useState<number>(0)
  const [followers, setFollowers] = useState<number>(0)
  const [stars, setStars] = useState<number>(0)
  const [loading, setLoading] = useState(true)
  const yearsOfExperience = getYearsOfExperience()
  const statusConfig = getWorkStatusConfig(portfolioConfig.workStatus.status)
  const { t } = useLanguage()

  const unlockedAchievements = portfolioConfig.achievements.filter(a => a.unlocked).length
  const totalAchievements = portfolioConfig.achievements.length

  useEffect(() => {
    const loadGitHubData = async () => {
      try {
        const profile = await fetchUserProfile()
        const repoStats = await getStats()

        if (profile) {
          setRepos(profile.public_repos)
          setFollowers(profile.followers)
        }

        if (repoStats) {
          setStars(repoStats.totalStars)
        }
      } catch (error) {
        console.error('Error loading GitHub data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadGitHubData()
  }, [])

  return (
    <div className="profile-stats-card card">
      <div className="card-header">{t.developerLevel}</div>

      <div className="level-section">
        <div className="level-display">
          <div className="level-circle">
            <svg className="level-ring" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="var(--border-color)"
                strokeWidth="8"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="var(--accent-blue)"
                strokeWidth="8"
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="level-number">{yearsOfExperience}+</div>
            <div className="level-number-label">years</div>
          </div>
          <div className="level-info">
            <h3 className="level-title">Software Engineer</h3>
            <p className="level-subtitle">Building Web &amp; Mobile Apps</p>
            <div className="work-status-badge" style={{ borderColor: statusConfig.color }}>
              <span className="status-dot" style={{ background: statusConfig.color, boxShadow: `0 0 8px ${statusConfig.color}` }}></span>
              {t.workStatus}
            </div>
          </div>
        </div>
      </div>

      <div className="profile-stats-badges">
        <div className="stat-badge">
          <span className="stat-badge-label">{t.repositories}</span>
          <span className="stat-badge-value">{loading ? '...' : repos}</span>
        </div>

        <div className="stat-badge">
          <span className="stat-badge-label">{t.followers}</span>
          <span className="stat-badge-value">{loading ? '...' : followers}</span>
        </div>

        <div className="stat-badge">
          <span className="stat-badge-label">{t.totalStars}</span>
          <span className="stat-badge-value">{loading ? '...' : stars}</span>
        </div>

        <div className="stat-badge">
          <span className="stat-badge-label">{t.achievements}</span>
          <span className="stat-badge-value">
            {unlockedAchievements}/{totalAchievements}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProfileStats