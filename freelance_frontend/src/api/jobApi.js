import axiosInstance from "../services/axiosInstance"

export const jobApi = {

  getJobs: async () => {
    const res = await axiosInstance.get("/api/jobs?page=0&size=10")
    return res.data
  },

  getJobById: async (jobId) => {
    const res = await axiosInstance.get(`/api/jobs/${jobId}`)
    return res.data
  },

  getMyJobs: async () => {
    const res = await axiosInstance.get("/api/jobs/my-jobs")
    return res.data
  },

  createJob: async (jobData) => {
    const res = await axiosInstance.post("/api/jobs", jobData)
    return res.data
  }

}