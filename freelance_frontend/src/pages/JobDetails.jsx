import React, { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axiosInstance from "../services/axiosInstance"
import toast from "react-hot-toast"
import { FiDollarSign, FiUser, FiTag, FiActivity, FiArrowLeft, FiSend, FiEye } from "react-icons/fi"

const JobDetails = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const loggedUser = JSON.parse(localStorage.getItem("user"))

  useEffect(() => { fetchJob() }, [])

  const fetchJob = async () => {
    try {
      const res = await axiosInstance.get(`/api/jobs/${jobId}`)
      setJob(res.data)
    } catch (err) { toast.error("Failed to load job") }
    finally { setLoading(false) }
  }

  if (loading) return (
    <div className="min-h-screen bg-[#f8faf9] flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-gray-400 text-sm">Loading job details...</p>
      </div>
    </div>
  )

  if (!job) return (
    <div className="min-h-screen bg-[#f8faf9] flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4">😕</div>
        <h3 className="text-xl font-display font-bold text-gray-800 mb-4">Job not found</h3>
        <button onClick={() => navigate('/jobs')} className="btn-primary px-5 py-2.5 rounded-xl text-sm">Browse Other Jobs</button>
      </div>
    </div>
  )

  const isOwner = loggedUser?.email === job.createdBy

  return (
    <div className="min-h-screen bg-[#f8faf9] py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/jobs')} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 text-sm font-medium mb-6 transition-colors group">
          <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Jobs
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-8">
              <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
                <span className="inline-block px-3 py-1 badge-green text-xs font-semibold rounded-full">{job.category}</span>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${job.status === 'OPEN' ? 'bg-green-50 text-green-600 border border-green-200' : 'bg-gray-100 text-gray-500'}`}>
                  {job.status || 'OPEN'}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-5 leading-tight">{job.title}</h1>
              <h3 className="text-base font-semibold text-gray-700 mb-3">Project Description</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{job.description}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-display font-semibold text-gray-800 mb-4 text-sm uppercase tracking-wider">Job Details</h3>
              <div className="space-y-4">
                {[
                  { icon: FiDollarSign, label: 'Budget', value: `$${job.budget}`, highlight: true },
                  { icon: FiUser, label: 'Posted by', value: job.createdBy },
                  { icon: FiTag, label: 'Category', value: job.category },
                  { icon: FiActivity, label: 'Status', value: job.status || 'OPEN' },
                ].map(({ icon: Icon, label, value, highlight }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-gray-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">{label}</p>
                      <p className={`text-sm font-semibold ${highlight ? 'text-primary text-base' : 'text-gray-800'}`}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              {!isOwner ? (
                <>
                  <button onClick={() => navigate(`/apply/${jobId}`)}
                    className="btn-primary w-full py-3 rounded-xl gap-2 text-sm font-semibold mb-3">
                    <FiSend size={15} /> Apply for this Job
                  </button>
                  <p className="text-xs text-gray-400 text-center">Free to apply · No hidden fees</p>
                </>
              ) : (
                <>
                  <button onClick={() => navigate(`/applications/${jobId}`)}
                    className="btn-primary w-full py-3 rounded-xl gap-2 text-sm font-semibold mb-3">
                    <FiEye size={15} /> View Applications
                  </button>
                  <p className="text-xs text-gray-400 text-center">You posted this job</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JobDetails
