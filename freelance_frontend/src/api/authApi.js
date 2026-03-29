import axiosInstance from '../services/axiosInstance'

export const authApi = {
  register: (email, password) => {
    return axiosInstance.post('/api/auth/register', {
      email,
      password,
    })
  },

  login: (email, password) => {
    return axiosInstance.post('/api/auth/login', {
      email,
      password,
    })
  },

  logout: () => {
    return axiosInstance.post('/api/auth/logout')
  },
}
