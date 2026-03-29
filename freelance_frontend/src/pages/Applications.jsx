import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axiosInstance from "../services/axiosInstance"
import toast from "react-hot-toast"
import { FiUser, FiExternalLink, FiCheckCircle, FiXCircle, FiArrowLeft, FiUsers, FiLoader } from "react-icons/fi"

const StatusBadge = ({ status }) => {
  const styles = { ACCEPTED: 'bg-green-50 text-green-700 border border-green-200', PENDING: 'bg-yellow-50 text-yellow-700 border border-yellow-200', REJECTED: 'bg-red-50 text-red-600 border border-red-200' }
  return <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status] || styles.PENDING}`}>{status}</span>
}

const Applications = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)

  useEffect(() => { fetchApplications() }, [])

  const fetchApplications = async () => {
    try { const res = await axiosInstance.get(`/api/applications/job/${jobId}`); setApplications(res.data) }
    catch (err) { toast.error("Failed to load applications") }
    finally { setLoading(false) }
  }

  const acceptApplication = async (id) => {
    setActionLoading(id + '-accept')
    try { await axiosInstance.post(`/api/applications/${id}/accept`); toast.success("Application accepted!"); fetchApplications() }
    catch { toast.error("Failed to accept") }
    finally { setActionLoading(null) }
  }

  const rejectApplication = async (id) => {
    setActionLoading(id + '-reject')
    try { await axiosInstance.post(`/api/applications/${id}/reject`); toast.success("Application rejected"); fetchApplications() }
    catch { toast.error("Failed to reject") }
    finally { setActionLoading(null) }
  }

  if (loading) return (
    <div className="min-h-screen bg-[#f8faf9] flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-gray-400 text-sm">Loading applications...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <div className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 text-sm font-medium mb-4 transition-colors group">
            <FiArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" /> Back
          </button>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-900">Job Applications</h1>
              <p className="text-gray-500 text-sm mt-1">Job #{jobId}</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-xl text-sm font-medium text-gray-600">
              <FiUsers size={15} />{applications.length} applicant{applications.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {applications.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-xl font-display font-bold text-gray-800 mb-2">No applications yet</h3>
            <p className="text-gray-400 text-sm">Applications will appear here once freelancers apply</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app.id} className="bg-white rounded-2xl border border-gray-100 p-6 card-hover">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-green-700 flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0">
                      {app.freelancerEmail?.[0]?.toUpperCase() || <FiUser size={18} />}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{app.freelancerEmail}</p>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <StatusBadge status={app.status} />
                        {app.expectedBudget && <span className="text-xs text-gray-500 font-medium">${app.expectedBudget} budget</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    {app.resumeUrl && (
                      <a href={app.resumeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:border-primary hover:text-primary transition-all">
                        <FiExternalLink size={14} /> View Resume
                      </a>
                    )}
                    {app.status === "PENDING" && (
                      <>
                        <button onClick={() => acceptApplication(app.id)} disabled={actionLoading === app.id + '-accept'}
                          className="flex items-center gap-1.5 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-semibold transition-all disabled:opacity-60">
                          {actionLoading === app.id + '-accept' ? <FiLoader className="animate-spin" size={14} /> : <FiCheckCircle size={14} />} Accept
                        </button>
                        <button onClick={() => rejectApplication(app.id)} disabled={actionLoading === app.id + '-reject'}
                          className="flex items-center gap-1.5 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl text-sm font-semibold transition-all disabled:opacity-60">
                          {actionLoading === app.id + '-reject' ? <FiLoader className="animate-spin" size={14} /> : <FiXCircle size={14} />} Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Applications
