import React, { useState, useEffect } from "react"
import { jobApi } from "../api/jobApi"
import { Link } from "react-router-dom"
import { FiArrowRight, FiDollarSign, FiBriefcase } from "react-icons/fi"

const MyJobs = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try { const data = await jobApi.getMyJobs(); setJobs(data) }
      catch (err) { console.error(err) }
      finally { setLoading(false) }
    }
    load()
  }, [])

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <div className="bg-white border-b border-gray-100 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-display font-bold text-gray-900 mb-1">My Jobs</h1>
          <p className="text-gray-500 text-sm">Jobs you have posted</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {loading ? (
          <div className="grid md:grid-cols-2 gap-5">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="skeleton h-4 w-3/4 rounded mb-3" /><div className="skeleton h-3 w-full rounded mb-2" /><div className="skeleton h-3 w-2/3 rounded" />
              </div>
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <div className="text-5xl mb-4">💼</div>
            <h3 className="text-xl font-display font-bold text-gray-800 mb-2">No jobs posted yet</h3>
            <p className="text-gray-400 text-sm mb-6">Post your first job to start finding great freelancers</p>
            <Link to="/post-job" className="btn-primary px-6 py-3 rounded-xl gap-2 text-sm">
              <FiBriefcase size={15} /> Post a Job
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {jobs.map(job => (
              <Link key={job.id} to={`/jobs/${job.id}`} className="bg-white rounded-2xl border border-gray-100 p-6 card-hover hover:border-primary/30 group block">
                <div className="flex items-start justify-between mb-3">
                  <span className="inline-block px-2.5 py-1 badge-green rounded-full text-xs font-semibold">{job.category || 'General'}</span>
                  <FiArrowRight size={16} className="text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all mt-0.5" />
                </div>
                <h3 className="font-display font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{job.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">{job.description}</p>
                {job.budget && <div className="flex items-center gap-1.5 text-primary text-sm font-semibold"><FiDollarSign size={14} />{job.budget}</div>}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyJobs
