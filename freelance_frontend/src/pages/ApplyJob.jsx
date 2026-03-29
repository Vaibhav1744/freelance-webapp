import React, { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axiosInstance from "../services/axiosInstance"
import toast from "react-hot-toast"
import { FiUpload, FiLoader, FiArrowLeft, FiCheckCircle, FiSend } from "react-icons/fi"

const ApplyJob = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const [resume, setResume] = useState(null)
  const [loading, setLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const handleFileChange = (file) => {
    if (file && file.type === "application/pdf") setResume(file)
    else toast.error("Please upload a PDF file")
  }

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false)
    handleFileChange(e.dataTransfer.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!resume) { toast.error("Please upload your resume"); return }
    const formData = new FormData()
    formData.append("resume", resume)
    try {
      setLoading(true)
      await axiosInstance.post(`/api/applications/apply/${jobId}`, formData, { headers: { "Content-Type": "multipart/form-data" } })
      toast.success("Application submitted successfully!")
      navigate("/jobs")
    } catch (error) { toast.error("Failed to submit application") }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] py-10 px-4">
      <div className="max-w-xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 text-sm font-medium mb-6 transition-colors group">
          <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="hero-bg px-8 py-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <FiSend size={18} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-white">Apply for Job</h1>
                <p className="text-gray-300 text-sm">Job #{jobId}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-800 mb-3">Upload Resume <span className="text-red-400">*</span></label>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => document.getElementById('resume-input').click()}
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
                  dragOver ? 'border-primary bg-green-50' : resume ? 'border-green-400 bg-green-50' : 'border-gray-200 bg-[#f8faf9] hover:border-primary hover:bg-green-50/50'
                }`}
              >
                <input id="resume-input" type="file" accept=".pdf" onChange={(e) => handleFileChange(e.target.files[0])} className="hidden" />
                {resume ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                      <FiCheckCircle size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{resume.name}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{(resume.size / 1024).toFixed(1)} KB · PDF</p>
                    </div>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setResume(null) }} className="text-xs text-gray-400 hover:text-red-500 transition-colors underline">Remove file</button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                      <FiUpload size={22} className="text-gray-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700 text-sm">{dragOver ? 'Drop your file here' : 'Click or drag & drop'}</p>
                      <p className="text-gray-400 text-xs mt-1">PDF only · Max 10MB</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mb-6">
              <p className="text-xs font-semibold text-blue-700 mb-1.5">📋 Before you apply</p>
              <ul className="text-xs text-blue-600 space-y-1">
                <li>• Make sure your resume is up to date</li>
                <li>• Include relevant work experience</li>
                <li>• Highlight skills matching the job</li>
              </ul>
            </div>

            <button type="submit" disabled={loading || !resume} className="btn-primary w-full py-4 rounded-xl gap-2 text-base">
              {loading ? <><FiLoader className="animate-spin" size={18} /><span>Submitting...</span></> : <><FiSend size={17} /><span>Submit Application</span></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ApplyJob
