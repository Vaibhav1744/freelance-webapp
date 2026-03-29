import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiLogOut, FiMenu, FiX, FiBriefcase, FiMessageSquare, FiGrid, FiCode, FiPlusCircle } from 'react-icons/fi'

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => { logout(); navigate('/login') }
  const isActive = (path) => location.pathname === path

  const mobileLinks = [
    ['/jobs', 'Find Jobs'],
    ['/post-job', 'Post Job'],
    ['/dashboard', 'Dashboard'],
    ['/chat', 'Messages'],
    ['/code-editor', 'Code Editor'],
  ]

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'} border-b border-gray-100`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <FiBriefcase className="text-white" size={16} />
            </div>
            <span className="text-xl font-bold font-display gradient-text">FreelanceHub</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {isAuthenticated ? (
              <>
                {[
                  { to: '/jobs', label: 'Find Jobs', icon: FiBriefcase },
                  { to: '/post-job', label: 'Post Job', icon: FiPlusCircle },
                  { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
                  { to: '/chat', label: 'Messages', icon: FiMessageSquare },
                  { to: '/code-editor', label: 'Code Editor', icon: FiCode },
                ].map(({ to, label, icon: Icon }) => (
                  <Link key={to} to={to}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(to) ? 'bg-green-50 text-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}>
                    <Icon size={15} /><span>{label}</span>
                  </Link>
                ))}
                <div className="flex items-center space-x-3 ml-3 pl-3 border-l border-gray-200">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-green-700 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                      {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <span className="text-sm text-gray-700 font-medium hidden lg:block">{user?.name || user?.email?.split('@')[0]}</span>
                  <button onClick={handleLogout}
                    className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-red-500 hover:bg-red-50 transition-all duration-200">
                    <FiLogOut size={15} /><span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/jobs" className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all">Browse Jobs</Link>
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary border border-gray-200 rounded-lg hover:border-primary transition-all duration-200">Login</Link>
                <Link to="/register" className="btn-primary px-4 py-2 text-sm rounded-lg shadow-sm">Get Started</Link>
              </>
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 pt-2 space-y-1 border-t border-gray-100 animate-slideIn">
            {isAuthenticated ? (
              <>
                {mobileLinks.map(([to, label]) => (
                  <Link key={to} to={to} onClick={() => setIsOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">{label}</Link>
                ))}
                <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg">Logout</button>
              </>
            ) : (
              <>
                <Link to="/jobs" onClick={() => setIsOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Browse Jobs</Link>
                <Link to="/login" onClick={() => setIsOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Login</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-primary font-semibold hover:bg-green-50 rounded-lg">Get Started</Link>
              </>
            )}
          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar