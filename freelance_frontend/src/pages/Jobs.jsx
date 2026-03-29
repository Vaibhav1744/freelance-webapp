import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { FiSearch, FiFilter, FiArrowRight, FiDollarSign, FiClock } from "react-icons/fi"
import axiosInstance from "../services/axiosInstance"
import { getCachedJobs, setCachedJobs } from "../store/jobCache"

const CATEGORY_COLORS = {
  'Web Development': 'bg-blue-50 text-blue-600 border-blue-100',
  'Design': 'bg-pink-50 text-pink-600 border-pink-100',
  'Data Science': 'bg-purple-50 text-purple-600 border-purple-100',
  'Backend': 'bg-orange-50 text-orange-600 border-orange-100',
  'Mobile App': 'bg-teal-50 text-teal-600 border-teal-100',
  default: 'bg-green-50 text-green-600 border-green-100',
}
const getCategoryStyle = (cat) => CATEGORY_COLORS[cat] || CATEGORY_COLORS.default

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  const loadJobs = async (pageNumber = 0) => {
    setLoading(true)
    try {
      const response = await axiosInstance.get(`/api/jobs?page=${pageNumber}&size=10`)
      setJobs(response.data.content)
      setTotalPages(response.data.totalPages)
      setPage(response.data.number)
    } catch (err) { console.error("Failed to load jobs", err) }
    finally { setLoading(false) }
    const cached = getCachedJobs()
    if (cached) { setJobs(cached); setLoading(false); return }
  }

  useEffect(() => { loadJobs() }, [])
  const filteredJobs = jobs.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <div className="bg-white border-b border-gray-100 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-2">Find Jobs</h1>
          <p className="text-gray-500 mb-7">Discover your next opportunity from thousands of listings</p>
          <div className="flex gap-3 max-w-2xl">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
              <input type="text" placeholder="Search jobs, skills, categories..."
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="input-modern w-full pl-11 pr-4 py-3 bg-[#f8faf9] text-gray-900 placeholder-gray-400" />
            </div>
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-600 text-sm font-medium hover:border-primary hover:text-primary transition-all">
              <FiFilter size={16} /><span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="skeleton h-4 w-20 rounded-full mb-4" />
                <div className="skeleton h-5 w-3/4 rounded mb-2" />
                <div className="skeleton h-4 w-full rounded mb-1" />
                <div className="skeleton h-4 w-2/3 rounded mb-5" />
                <div className="skeleton h-4 w-24 rounded" />
              </div>
            ))}
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-display font-bold text-gray-800 mb-2">No jobs found</h3>
            <p className="text-gray-400">Try adjusting your search terms</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-400 mb-5">{filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredJobs.map((job) => (
                <Link key={job.id} to={`/jobs/${job.id}`}
                  className="bg-white rounded-2xl p-6 border border-gray-100 card-hover hover:border-primary/30 group block">
                  <div className="flex items-start justify-between mb-4">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold border ${getCategoryStyle(job.category)}`}>{job.category}</span>
                    <FiArrowRight size={16} className="text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all mt-0.5" />
                  </div>
                  <h3 className="text-base font-display font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors leading-snug">{job.title}</h3>
                  <p className="text-gray-500 text-sm mb-5 leading-relaxed line-clamp-2">{job.description?.slice(0, 110)}{job.description?.length > 110 ? '...' : ''}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 font-bold text-primary text-sm">
                      <FiDollarSign size={14} /><span>{job.budget}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                      <FiClock size={12} /><span>Apply now</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {!loading && totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 gap-2">
            <button disabled={page === 0} onClick={() => loadJobs(page - 1)}
              className="px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:border-primary hover:text-primary transition-all disabled:opacity-40 disabled:cursor-not-allowed">
              Previous
            </button>
            <span className="px-4 py-2 text-sm text-gray-500 font-medium">{page + 1} / {totalPages}</span>
            <button disabled={page + 1 === totalPages} onClick={() => loadJobs(page + 1)}
              className="px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:border-primary hover:text-primary transition-all disabled:opacity-40 disabled:cursor-not-allowed">
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Jobs
