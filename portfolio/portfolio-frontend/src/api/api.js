import axios from 'axios'

// Base API instance
const api = axios.create({
  baseURL: '/api',   // proxied to Django via vite.config.js
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

/**
 * Fetch all projects from the Django backend.
 * @returns {Promise<Array>}
 */
export async function fetchProjects() {
  const response = await api.get('/projects/')
  return response.data
}

/**
 * Submit the contact form.
 * @param {{ name: string, email: string, subject: string, message: string }} formData
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export async function submitContact(formData) {
  const response = await api.post('/contact/', formData)
  return response.data
}

export default api
