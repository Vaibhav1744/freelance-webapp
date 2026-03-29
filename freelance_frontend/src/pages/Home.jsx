import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiBriefcase, FiUsers, FiTrendingUp, FiArrowRight, FiCheckCircle, FiZap } from 'react-icons/fi'

const Home = () => {
  const { isAuthenticated } = useAuth()

  const categories = [
    { label: 'Web Dev', emoji: '💻', count: '2.4k jobs' },
    { label: 'Design', emoji: '🎨', count: '1.8k jobs' },
    { label: 'Mobile', emoji: '📱', count: '950 jobs' },
    { label: 'Data Science', emoji: '📊', count: '1.2k jobs' },
    { label: 'DevOps', emoji: '⚙️', count: '670 jobs' },
    { label: 'Writing', emoji: '✍️', count: '1.5k jobs' },
  ]

  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="hero-bg py-24 px-4 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-green-300 text-sm font-medium mb-6">
              <FiZap size={14} className="text-yellow-400" />
              <span>Trusted by 50,000+ professionals</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.05] mb-6">
              Find the perfect{' '}
              <span className="gradient-text">freelance</span>{' '}
              services
            </h1>

            <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
              Connect with world-class talent or land your dream projects. Build your career on your own terms.
            </p>

            <div className="flex flex-wrap gap-3 mb-8 justify-center">
              {['No hidden fees', 'Secure payments', 'Verified freelancers', 'Money-back guarantee'].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-green-300 text-xs font-medium">
                  <FiCheckCircle size={13} /><span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to={isAuthenticated ? '/jobs' : '/register'}
                className="btn-primary px-7 py-3.5 text-base rounded-xl gap-2 shadow-lg">
                Get Started Free <FiArrowRight size={17} />
              </Link>
              <Link to="/jobs"
                className="px-7 py-3.5 text-base font-semibold text-white border border-white/20 rounded-xl hover:bg-white/10 transition-all inline-flex items-center gap-2">
                <FiBriefcase size={17} /> Browse Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* ── CATEGORIES ── */}
      <section className="py-16 px-4 bg-[#f8faf9]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">Browse by Category</h2>
            <p className="text-gray-500">Explore thousands of opportunities across every field</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link key={cat.label} to="/jobs" className="bg-white rounded-xl p-5 text-center card-hover border border-gray-100 hover:border-primary/30 group cursor-pointer">
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform inline-block">{cat.emoji}</div>
                <p className="text-sm font-semibold text-gray-800 mb-1">{cat.label}</p>
                <p className="text-xs text-gray-400">{cat.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* ── HOW IT WORKS ── */}
      <section className="py-16 px-4 bg-[#f8faf9]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-gray-500">Get started in three simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Create Account', desc: 'Sign up free and build your professional profile in minutes.', emoji: '👤' },
              { step: '2', title: 'Find or Post', desc: 'Browse thousands of jobs or post your project to find the right talent.', emoji: '🔍' },
              { step: '3', title: 'Get Paid', desc: "Complete work, get paid securely. It's that simple.", emoji: '💰' },
            ].map(({ step, title, desc, emoji }) => (
              <div key={step} className="text-center group">
                <div className="relative inline-block mb-5">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-2xl mx-auto group-hover:border-primary/40 group-hover:shadow-md transition-all">{emoji}</div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center font-display">{step}</span>
                </div>
                <h3 className="text-lg font-display font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="hero-bg py-20 px-4 relative">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Ready to start earning?</h2>
          <p className="text-gray-300 mb-8 text-lg">Join thousands of freelancers and clients building the future of work.</p>
          {!isAuthenticated && (
            <Link to="/register" className="btn-primary px-8 py-4 text-base rounded-xl gap-2 shadow-lg">
              Create Free Account <FiArrowRight size={18} />
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home