// API utility functions for backend integration
import { getToken, logout } from './auth'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export const apiClient = {
  async post(endpoint, data) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  },

  async get(endpoint) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  }
}

// Contact form submission
export const submitContactForm = async (formData) => {
  return apiClient.post('/contact', formData)
}

// Quote request submission
export const submitQuoteRequest = async (quoteData) => {
  return apiClient.post('/quote', quoteData)
}

// Newsletter subscription
export const subscribeNewsletter = async (email) => {
  return apiClient.post('/newsletter', { email })
}

// Get all services
export const getServices = async () => {
  return apiClient.get('/services')
}

// Get single service by ID
export const getServiceById = async (id) => {
  return apiClient.get(`/services/${id}`)
}

// Get all published blogs
export const getBlogs = async (category = null) => {
  const endpoint = category ? `/blogs?category=${category}` : '/blogs'
  return apiClient.get(endpoint)
}

// Get single blog by slug or ID
export const getBlogBySlug = async (slugOrId) => {
  return apiClient.get(`/blogs/${slugOrId}`)
}

// Get blog categories
export const getBlogCategories = async () => {
  return apiClient.get('/blogs/categories')
}

// Admin API with authentication
export const apiRequest = async (endpoint, options = {}) => {
  const token = getToken()

  // Don't set Content-Type for FormData - let the browser set it with boundary
  const isFormData = options.body instanceof FormData

  const headers = {
    ...(!isFormData && { 'Content-Type': 'application/json' }),
    ...options.headers,
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const config = {
    ...options,
    headers,
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config)
    const data = await response.json()

    if (response.status === 401) {
      logout()
      window.location.href = '/admin'
      throw new Error('Unauthorized')
    }

    if (!response.ok) {
      throw new Error(data.message || 'API request failed')
    }

    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Admin API endpoints
export const adminAPI = {
  // Auth
  login: (credentials) =>
    apiRequest('/admin/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  logout: () =>
    apiRequest('/admin/logout', { method: 'POST' }),

  me: () =>
    apiRequest('/admin/me'),

  // Dashboard
  getStats: () =>
    apiRequest('/admin/stats'),

  // Enquiries
  getContacts: (status) =>
    apiRequest(`/admin/enquiries/contacts${status ? `?status=${status}` : ''}`),

  getQuotes: (status) =>
    apiRequest(`/admin/enquiries/quotes${status ? `?status=${status}` : ''}`),

  updateEnquiryStatus: (type, id, status) =>
    apiRequest(`/admin/enquiries/${type}/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  addEnquiryComment: (type, id, comment) =>
    apiRequest(`/admin/enquiries/${type}/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify({ comment }),
    }),

  deleteEnquiry: (type, id) =>
    apiRequest(`/admin/enquiries/${type}/${id}`, { method: 'DELETE' }),

  // Blogs
  getBlogs: (status) =>
    apiRequest(`/admin/blogs${status ? `?status=${status}` : ''}`),

  getBlog: (id) =>
    apiRequest(`/admin/blogs/${id}`),

  createBlog: (formData) =>
    apiRequest('/admin/blogs', {
      method: 'POST',
      body: formData,
    }),

  updateBlog: (id, formData) => {
    // Laravel doesn't support PUT with FormData, so we use POST with _method
    formData.append('_method', 'PUT')
    return apiRequest(`/admin/blogs/${id}`, {
      method: 'POST',
      body: formData,
    })
  },

  deleteBlog: (id) =>
    apiRequest(`/admin/blogs/${id}`, { method: 'DELETE' }),

  publishBlog: (id) =>
    apiRequest(`/admin/blogs/${id}/publish`, { method: 'POST' }),

  unpublishBlog: (id) =>
    apiRequest(`/admin/blogs/${id}/unpublish`, { method: 'POST' }),

  // User Management (Super admin only)
  getUsers: () =>
    apiRequest('/admin/users'),

  createUser: (userData) =>
    apiRequest('/admin/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  updateUser: (id, userData) =>
    apiRequest(`/admin/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),

  deleteUser: (id) =>
    apiRequest(`/admin/users/${id}`, { method: 'DELETE' }),
}
