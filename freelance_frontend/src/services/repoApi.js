import axiosInstance from "./axiosInstance";

export const repoApi = {

  getFiles: (repoId) =>
    axiosInstance.get(`/api/files/${repoId}`),

  createFile: (file) =>
    axiosInstance.post(`/api/files`, file),

  updateFile: (id, file) =>
    axiosInstance.put(`/api/files/${id}`, file),

  deleteFile: (id) =>
    axiosInstance.delete(`/api/files/${id}`),

  getCommits: (repoId) =>
    axiosInstance.get(`/api/commits/${repoId}`),

  commit: (repoId, message, snapshot, taskId) =>
    axiosInstance.post(
      `/api/commits/${repoId}?message=${encodeURIComponent(message)}&snapshot=${encodeURIComponent(snapshot)}&taskId=${taskId}`
    ),

  downloadRepo: (repoId) =>
    axiosInstance.get(`/api/repos/download/${repoId}`, {
      responseType: "blob",
    }),
};