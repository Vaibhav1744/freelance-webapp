import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axiosInstance from '../services/axiosInstance'
import { FiMail, FiLock, FiUser, FiLoader, FiArrowRight, FiBriefcase } from 'react-icons/fi'
import toast from 'react-hot-toast'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axiosInstance.post("/api/auth/register", { name, email, password })
      const data = res.data
      login({ email: data.email, name: data.name, role: data.role }, data.token)
      toast.success("Account created successfully!")
      navigate("/")
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed")
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] flex">
      <div className="hidden lg:flex lg:w-1/2 hero-bg flex-col justify-between p-12 relative">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <FiBriefcase className="text-white" size={17} />
            </div>
            <span className="text-xl font-display font-bold text-white">FreelanceHub</span>
          </div>
          <h2 className="text-4xl font-display font-bold text-white leading-tight mb-4">
            Start your <span className="gradient-text">freelance</span> journey today
          </h2>
          <p className="text-gray-300 leading-relaxed">Create a free account and access thousands of remote opportunities worldwide.</p>
        </div>
        <div className="relative z-10 grid grid-cols-2 gap-4">
          {[{ value: '50K+', label: 'Freelancers' },{ value: '10K+', label: 'Active Jobs' },{ value: '$5M+', label: 'Paid Out' },{ value: '4.9★', label: 'Avg Rating' }].map(({ value, label }) => (
            <div key={label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-xl font-display font-bold text-white">{value}</p>
              <p className="text-gray-400 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="flex lg:hidden items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <FiBriefcase className="text-white" size={15} />
            </div>
            <span className="text-lg font-display font-bold gradient-text">FreelanceHub</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">Create your account</h1>
            <p className="text-gray-500">Free forever. No credit card required.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="text" placeholder="John Doe"
                  className="input-modern w-full pl-10 pr-4 py-3 bg-white text-gray-900 placeholder-gray-400"
                  value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            </div>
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
                <input type="password" placeholder="Min 8 characters"
                  className="input-modern w-full pl-10 pr-4 py-3 bg-white text-gray-900"
                  value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3.5 rounded-xl gap-2 text-base mt-2">
              {loading ? <FiLoader className="animate-spin" size={18} /> : <>Create Account <FiArrowRight size={16} /></>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
          </p>
          <p className="mt-4 text-center text-xs text-gray-400">
            By signing up, you agree to our{' '}
            <a href="#" className="text-gray-500 hover:text-primary">Terms</a> and{' '}
            <a href="#" className="text-gray-500 hover:text-primary">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
