import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axiosInstance from '../services/axiosInstance'
import { FiMail, FiLock, FiLoader, FiArrowRight, FiBriefcase } from 'react-icons/fi'
import toast from 'react-hot-toast'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axiosInstance.post("/api/auth/login", { email, password })
const data = res.data

// Decode email from JWT payload (no library needed)
const payload = JSON.parse(atob(data.token.split('.')[1]))

login({ email: payload.sub, role: payload.role }, data.token)
toast.success("Welcome back!")
navigate("/")
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed")
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 hero-bg flex-col justify-between p-12 relative">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <FiBriefcase className="text-white" size={17} />
            </div>
            <span className="text-xl font-display font-bold text-white">FreelanceHub</span>
          </div>
          <h2 className="text-4xl font-display font-bold text-white leading-tight mb-4">
            Your next great <span className="gradient-text">opportunity</span> is waiting
          </h2>
          <p className="text-gray-300 leading-relaxed">Join 50,000+ professionals building their careers on FreelanceHub.</p>
        </div>
        <div className="relative z-10 space-y-3">
          {['10,000+ active projects', '$5M+ paid to freelancers', 'Secure & transparent payments'].map(item => (
            <div key={item} className="flex items-center gap-3 text-gray-300 text-sm">
              <div className="w-5 h-5 rounded-full bg-primary/30 border border-primary/50 flex items-center justify-center flex-shrink-0">
                <span className="text-primary text-xs">✓</span>
              </div>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="flex lg:hidden items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <FiBriefcase className="text-white" size={15} />
            </div>
            <span className="text-lg font-display font-bold gradient-text">FreelanceHub</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">Welcome back</h1>
            <p className="text-gray-500">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="email" placeholder="you@example.com"
                  className="input-modern w-full pl-10 pr-4 py-3 bg-white text-gray-900 placeholder-gray-400"
                  value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="password" placeholder="••••••••"
                  className="input-modern w-full pl-10 pr-4 py-3 bg-white text-gray-900"
                  value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3.5 rounded-xl gap-2 text-base mt-2">
              {loading ? <FiLoader className="animate-spin" size={18} /> : <>Sign In <FiArrowRight size={16} /></>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-semibold hover:underline">Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
