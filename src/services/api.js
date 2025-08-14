import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use((config) => {
  console.log('API Request:', config.method?.toUpperCase(), config.url)
  return config
})

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url)
    return response
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data, error.config?.url)
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  getStatus: () => api.get('/auth/status'),
}

export const todoAPI = {
  createTodo: (data) => api.post('/todos', data),
  getTodos: (params) => api.get('/todos', { params }),
  getTodo: (id) => api.get(`/todos/${id}`),
  updateTodo:(id, data) => api.put(`/todos/${id}`, data),
  deleteTodo:(id) => api.delete(`/todos/${id}`),
  toggleTodo:(id) => api.patch(`/todos/${id}/toggle`),
}

export default api