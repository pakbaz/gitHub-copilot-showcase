export interface BlogPost {
  id: string
  title: string
  slug: string
  description: string
  content?: string
  image?: string
  author: string
  createdAt: string
  updatedAt?: string
  published?: boolean
}

export interface BlogPostsResponse {
  posts: BlogPost[]
  pagination: {
    current: number
    pages: number
    total: number
    limit: number
  }
}

export interface ApiError {
  error: string
}
