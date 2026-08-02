import { useState, useEffect } from 'react'
import './Header.css'
import { useLanguage } from '../contexts/LanguageContext'
import { Language } from '../services/languageService'

function Header() {
  const [activeSection, setActiveSection] = useState('profile')
  const [showUserDropdown, setShowUserDropdown] = useState(false)
  const [showLanguageSubmenu, setShowLanguageSubmenu] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    setActiveSection(sectionId)

    const section = document.getElementById(sectionId)
    if (section) {
      const headerOffset = 100
      const elementPosition = section.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })

      section.classList.add('highlight-pulse')
      setTimeout(() => {
        section.classList.remove('highlight-pulse')
      }, 2000)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['profile', 'projects', 'contact', 'skills']
      const scrollPosition = window.scrollY + window.innerHeight / 3

      let currentSection = 'profile'
      let closestDistance = Infinity

      for (const sectionId of sections) {
        const section = document.getElementById(sectionId)
        if (section) {
          const rect = section.getBoundingClientRect()
          const sectionTop = rect.top + window.scrollY
          const sectionMiddle = sectionTop + (rect.height / 2)
          const distance = Math.abs(scrollPosition - sectionMiddle)

          if (distance < closestDistance) {
            closestDistance = distance
            currentSection = sectionId
          }
        }
      }

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang)
    setShowLanguageSubmenu(false)
    setShowUserDropdown(false)
  }

  const handleLanguageMouseEnter = () => {
    setShowLanguageSubmenu(true)
  }

  const handleLanguageMouseLeave = () => {
    setShowLanguageSubmenu(false)
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('.user-dropdown-btn') && !target.closest('.user-dropdown-menu')) {
        setShowUserDropdown(false)
        setShowLanguageSubmenu(false)
      }
    }

    if (showUserDropdown) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [showUserDropdown])

  return (
    <header className="header">
      <div className="header-topbar">
        <div className="header-topbar-container">
          <div className="topbar-left"></div>
          <div className="topbar-right">
            <div style={{ position: 'relative' }}>
              <button
                className="user-dropdown-btn"
                title="Account Menu"
                onClick={() => setShowUserDropdown(!showUserDropdown)}
              >
                <span className="user-name">Sohaib Khan</span>
                <svg className="dropdown-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" fill="currentColor">
                  <polygon points="6,8 2,4 10,4"></polygon>
                </svg>
              </button>

              {showUserDropdown && (
                <div className="user-dropdown-menu">
                  <div
                    className="dropdown-item dropdown-language"
                    onMouseEnter={handleLanguageMouseEnter}
                    onMouseLeave={handleLanguageMouseLeave}
                  >
                    Change language

                    {showLanguageSubmenu && (
                      <div
                        className="dropdown-submenu"
                        onMouseEnter={handleLanguageMouseEnter}
                        onMouseLeave={handleLanguageMouseLeave}
                      >
                        <button className="dropdown-submenu-item" onClick={() => handleLanguageSelect('english')}>
                          English {language === 'english' && '✓'}
                        </button>
                        <button className="dropdown-submenu-item" onClick={() => handleLanguageSelect('urdu')}>
                          اردو {language === 'urdu' && '✓'}
                        </button>
                        <button className="dropdown-submenu-item" onClick={() => handleLanguageSelect('emoji')}>
                          Emoji Only {language === 'emoji' && '✓'}
                        </button>
                        <button className="dropdown-submenu-item" onClick={() => handleLanguageSelect('binary')}>
                          Binary {language === 'binary' && '✓'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <a href="#profile" className="user-avatar-link" title="View Profile">
              <img
                src="/profile-avatar.gif"
                alt="Sohaib Khan"
                className="user-avatar-img"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="header-container">
          <div className="header-left">
            <div className="logo">
              <span className="logo-text">{t.portfolioTitle}</span>
            </div>
            <nav className="nav">
              <a href="#profile" className={`nav-link ${activeSection === 'profile' ? 'active' : ''}`} onClick={(e) => scrollToSection(e, 'profile')}>
                {t.profile}
              </a>
              <a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`} onClick={(e) => scrollToSection(e, 'projects')}>
                {t.projects}
              </a>
              <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} onClick={(e) => scrollToSection(e, 'contact')}>
                {t.contact}
              </a>
              <a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`} onClick={(e) => scrollToSection(e, 'skills')}>
                {t.skills}
              </a>
            </nav>
          </div>
          <div className="header-right"></div>
        </div>
      </div>
    </header>
  )
}

export default Header