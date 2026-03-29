let cachedJobs = null

export const getCachedJobs = () => cachedJobs

export const setCachedJobs = (jobs) => {
  cachedJobs = jobs
}