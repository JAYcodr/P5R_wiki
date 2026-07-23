import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/persona', label: 'Persona图鉴', icon: '👤' },
  { path: '/confidants', label: 'Co-op指南', icon: '🤝' },
  { path: '/calendar', label: '日程规划', icon: '📅' },
  { path: '/palaces', label: '殿堂攻略', icon: '🏛️' },
  { path: '/battle', label: '战斗系统', icon: '⚔️' },
  { path: '/velvet-room', label: '合成模拟', icon: '🔮' },
  { path: '/social-stats', label: '人格指数', icon: '📊' },
  { path: '/bosses', label: 'Boss图鉴', icon: '👹' },
]

export default function Navbar() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-p5-dark/95 backdrop-blur-md border-b border-p5-red/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-p5-red font-heading font-black text-2xl tracking-wider">
              P5R
            </span>
            <span className="text-p5-white font-heading text-sm">
              WIKI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'bg-p5-red text-white shadow-p5'
                    : 'text-p5-white-dark hover:bg-p5-gray hover:text-p5-red'
                }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-p5-white hover:text-p5-red transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-p5-gray">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'bg-p5-red text-white'
                      : 'text-p5-white-dark hover:bg-p5-gray'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
