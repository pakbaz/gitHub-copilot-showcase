import axios from 'axios'
import { BlogPost, BlogPostsResponse } from '../types'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export const blogApi = {
  // Get all blog posts with pagination
  getPosts: async (page = 1, limit = 10): Promise<BlogPostsResponse> => {
    const response = await api.get<BlogPostsResponse>('/posts', {
      params: { page, limit }
    })
    return response.data
  },

  // Get single blog post by slug
  getPost: async (slug: string): Promise<BlogPost> => {
    const response = await api.get<BlogPost>(`/posts/${slug}`)
    return response.data
  },

  // Get recent posts
  getRecentPosts: async (count = 5): Promise<BlogPost[]> => {
    const response = await api.get<BlogPost[]>(`/posts/recent/${count}`)
    return response.data
  },

  // Health check
  healthCheck: async (): Promise<{ status: string; timestamp: string }> => {
    const response = await api.get('/health')
    return response.data
  }
}

export default api
