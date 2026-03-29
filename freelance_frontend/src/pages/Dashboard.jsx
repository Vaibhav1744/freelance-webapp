import React, { useEffect, useState } from "react"
import axiosInstance from "../services/axiosInstance"
import { Link } from "react-router-dom"
import { FiBriefcase, FiFolder, FiFileText, FiExternalLink, FiGrid } from "react-icons/fi"
import { useAuth } from "../context/AuthContext"

const StatusBadge = ({ status }) => {
  const styles = { ACCEPTED: 'bg-green-50 text-green-700 border border-green-200', PENDING: 'bg-yellow-50 text-yellow-700 border border-yellow-200', REJECTED: 'bg-red-50 text-red-600 border border-red-200' }
  return <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[status] || styles.PENDING}`}>{status}</span>
}

const SectionCard = ({ icon: Icon, title, count, children, emptyMsg }) => (
  <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
          <Icon size={15} className="text-primary" />
        </div>
        <h2 className="font-display font-bold text-gray-900 text-base">{title}</h2>
      </div>
      {count > 0 && <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{count}</span>}
    </div>
    <div className="p-6">
      {count === 0 ? <div className="text-center py-8"><p className="text-gray-400 text-sm">{emptyMsg}</p></div> : children}
    </div>
  </div>
)

const Dashboard = () => {
  const { user } = useAuth()
  const [myApplications, setMyApplications] = useState([])
  const [myJobs, setMyJobs] = useState([])

  useEffect(() => { fetchApplications(); fetchMyJobs() }, [])

  const fetchApplications = async () => {
    try { const res = await axiosInstance.get("/api/applications/my-applications"); setMyApplications(res.data) }
    catch (err) { console.error(err) }
  }
  const fetchMyJobs = async () => {
    try { const res = await axiosInstance.get("/api/jobs/my-jobs"); setMyJobs(res.data.content) }
    catch (err) { console.error(err) }
  }

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <div className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-green-700 flex items-center justify-center text-white text-lg font-display font-bold shadow-sm">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-500 text-sm">Welcome back, {user?.name || 'there'} 👋</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {[
              { label: 'Active Work', value: myApplications.filter(a => a.status === 'ACCEPTED').length, color: 'text-green-600', bg: 'bg-green-50' },
              { label: 'Applications', value: myApplications.length, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Posted Jobs', value: myJobs.length, color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Pending', value: myApplications.filter(a => a.status === 'PENDING').length, color: 'text-yellow-600', bg: 'bg-yellow-50' },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className={`${bg} rounded-xl p-4`}>
                <p className={`text-2xl font-display font-bold ${color}`}>{value}</p>
                <p className="text-gray-500 text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="grid lg:grid-cols-2 gap-6">
          <SectionCard icon={FiGrid} title="My Active Work" count={myApplications.filter(a => a.status === 'ACCEPTED').length} emptyMsg="No active work yet. Apply to jobs to get started!">
            <div className="space-y-3">
              {myApplications.filter(a => a.status === 'ACCEPTED').map(app => (
                <div key={app.id} className="flex items-center justify-between p-4 bg-[#f8faf9] rounded-xl border border-gray-100">
                  <div><p className="font-semibold text-gray-900 text-sm">Task #{app.id}</p><StatusBadge status={app.status} /></div>
                  <div className="flex gap-2">
                    <Link to={`/repo/${app.repoId || 1}`} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg hover:bg-gray-700 transition-colors">
                      <FiFolder size={12} /> Workspace
                    </Link>
                    {app.resumeUrl && (
                      <a href={app.resumeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-medium rounded-lg hover:border-gray-400 transition-colors">
                        <FiExternalLink size={12} /> Resume
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard icon={FiFolder} title="Repositories" count={myJobs.length} emptyMsg="No repositories yet.">
            <div className="grid grid-cols-2 gap-2">
              {myJobs.map(job => (
                <Link key={job.id} to={`/repo/${job.repoId || 1}`} className="flex items-center gap-2 px-3 py-2.5 bg-gray-900 text-white text-xs font-medium rounded-xl hover:bg-gray-700 transition-colors truncate">
                  <FiFolder size={13} className="flex-shrink-0" /><span className="truncate">{job.title}</span>
                </Link>
              ))}
            </div>
          </SectionCard>

          <SectionCard icon={FiFileText} title="My Applications" count={myApplications.length} emptyMsg="No applications yet. Browse jobs to apply!">
            <div className="space-y-3">
              {myApplications.map(app => (
                <div key={app.id} className="flex items-center justify-between p-4 bg-[#f8faf9] rounded-xl border border-gray-100">
                  <div><p className="font-semibold text-gray-900 text-sm">Application #{app.id}</p><StatusBadge status={app.status} /></div>
                  {app.resumeUrl && (
                    <a href={app.resumeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-primary text-xs font-medium hover:underline">
                      Resume <FiExternalLink size={11} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard icon={FiBriefcase} title="My Posted Jobs" count={myJobs.length} emptyMsg="No jobs posted yet. Post a job to find talent!">
            <div className="space-y-3">
              {myJobs.map(job => (
                <div key={job.id} className="flex items-center justify-between p-4 bg-[#f8faf9] rounded-xl border border-gray-100">
                  <div><p className="font-semibold text-gray-900 text-sm">{job.title}</p><p className="text-gray-400 text-xs mt-0.5">Budget: ${job.budget}</p></div>
                  <Link to={`/applications/${job.id}`} className="btn-primary px-3 py-1.5 text-xs rounded-lg">View Applications</Link>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
