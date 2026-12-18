
import axios from 'axios'

// Django backend hosted on Render
const api = axios.create({
  baseURL: 'https://backend-portfolios.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
})

/**
 * Fetch all projects from Django.
 */
export async function fetchProjects() {
  try {
    const response = await api.get('/projects/')
    return response.data
  } catch (error) {
    console.error('Error fetching projects:', error)
    throw error
  }
}

/**
 * Submit contact form.
 */
export async function submitContact(formData) {
  try {
    const response = await api.post('/contact/', formData)
    return response.data
  } catch (error) {
    console.error(
      'Contact form error:',
      error.response?.data || error.message
    )

    throw new Error(
      error.response?.data?.message ||
      'Unable to send your message. Please try again.'
    )
  }
}

export default api
