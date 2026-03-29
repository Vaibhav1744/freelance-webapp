import React, { useState } from 'react'
import { FiLoader, FiBriefcase, FiFileText, FiTag, FiDollarSign, FiCalendar, FiCheckCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { jobApi } from "../api/jobApi"

const CATEGORIES = ['Web Development', 'Design', 'Data Science', 'Backend', 'Mobile App']

const PostJob = () => {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ title: '', description: '', category: 'Web Development', budget: '', deadline: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await jobApi.createJob(formData)
      toast.success("Job posted successfully!")
      setSubmitted(true)
      setFormData({ title: "", description: "", category: "Web Development", budget: "", deadline: "" })
      setTimeout(() => setSubmitted(false), 3000)
    } catch (err) { toast.error("Failed to post job") }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <div className="bg-white border-b border-gray-100 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-2">Post a New Job</h1>
          <p className="text-gray-500">Reach thousands of skilled freelancers ready to work</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {submitted && (
            <div className="bg-green-50 border-b border-green-100 px-6 py-4 flex items-center gap-3 text-green-700 animate-fadeIn">
              <FiCheckCircle size={18} /><span className="text-sm font-medium">Your job has been posted successfully!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"><FiBriefcase size={14} className="text-gray-400" /> Job Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g., Build a React Dashboard"
                className="input-modern w-full px-4 py-3 bg-[#f8faf9] text-gray-900 placeholder-gray-400" />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"><FiFileText size={14} className="text-gray-400" /> Job Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} required rows={6}
                placeholder="Describe the project scope, requirements, deliverables..."
                className="input-modern w-full px-4 py-3 bg-[#f8faf9] text-gray-900 placeholder-gray-400 resize-none" />
              <p className="text-xs text-gray-400 mt-1.5">Be specific about your requirements to attract the best talent</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"><FiTag size={14} className="text-gray-400" /> Category</label>
                <select name="category" value={formData.category} onChange={handleChange}
                  className="input-modern w-full px-4 py-3 bg-[#f8faf9] text-gray-900 appearance-none cursor-pointer">
                  {CATEGORIES.map(cat => <option key={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"><FiDollarSign size={14} className="text-gray-400" /> Budget (USD)</label>
                <input type="number" name="budget" value={formData.budget} onChange={handleChange} required placeholder="e.g., 500"
                  className="input-modern w-full px-4 py-3 bg-[#f8faf9] text-gray-900 placeholder-gray-400" />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"><FiCalendar size={14} className="text-gray-400" /> Deadline</label>
              <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required
                className="input-modern w-full px-4 py-3 bg-[#f8faf9] text-gray-900" />
            </div>

            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="text-xs font-semibold text-green-700 mb-2">💡 Tips for a great job post</p>
              <ul className="text-xs text-green-600 space-y-1">
                <li>• Be specific about deliverables and timeline</li>
                <li>• Mention required skills and experience level</li>
                <li>• Set a realistic budget to attract quality proposals</li>
              </ul>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-4 rounded-xl gap-2 text-base">
              {loading ? <><FiLoader className="animate-spin" size={18} /><span>Posting...</span></> : <><FiBriefcase size={18} /><span>Post Job</span></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default PostJob
