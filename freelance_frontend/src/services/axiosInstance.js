import axios from 'axios'
import toast from 'react-hot-toast'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - add JWT token to all requests
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - global error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle timeout
    if (error.code === 'ECONNABORTED') {
      toast.error('Server is not responding. Please try again.')
      return Promise.reject(error)
    }

    // Handle network errors
    if (!error.response) {
      toast.error('Unable to connect to server.')
      return Promise.reject(error)
    }

    const { status, data } = error.response

    // Handle 401 Unauthorized
    if (status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      toast.error('Session expired. Please login again.')
      window.location.href = '/login'
      return Promise.reject(error)
    }

    // Extract error message from backend response
    const errorMessage = data?.error || data?.message || 'Something went wrong'
    toast.error(errorMessage)

    return Promise.reject(error)
  }
)

export default axiosInstance
