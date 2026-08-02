import { portfolioConfig } from '../config/portfolio.config'
import { useLanguage } from '../contexts/LanguageContext'
import './Showcases.css'

function TechnicalSkills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="showcase-card card tech-stack">
      <div className="card-header">{t.technicalSkills}</div>
      <div className="skills-showcase">
        {Object.entries(portfolioConfig.technicalSkills).map(([category, skills]) => (
          <div key={category} className="skill-category">
            <h3 className="skill-category-title">{category}</h3>
            <div className="skill-tags">
              {skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TechnicalSkills