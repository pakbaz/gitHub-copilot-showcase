import { useState, useEffect } from 'react'
import { Typography, Box, Pagination, Alert } from '@mui/material'
import { blogApi } from '../services/api'
import { BlogPost, BlogPostsResponse } from '../types'
import BlogCard from '../components/BlogCard'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

const HomePage = () => {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pagination, setPagination] = useState({
    current: 1,
    pages: 1,
    total: 0,
    limit: 9
  })

  const fetchPosts = async (page = 1) => {
    try {
      setLoading(true)
      setError(null)
      const response: BlogPostsResponse = await blogApi.getPosts(page, pagination.limit)
      setPosts(response.posts)
      setPagination(response.pagination)
    } catch (err) {
      setError('Failed to load blog posts. Please try again later.')
      console.error('Error fetching posts:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    fetchPosts(value)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) {
    return <LoadingSpinner variant="skeleton" message="Loading delicious recipes..." />
  }

  if (error) {
    return <ErrorMessage variant="page" message={error} onRetry={() => fetchPosts()} />
  }

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 50%, #FF6B9D 100%)',
          color: 'white',
          py: { xs: 6, md: 10 },
          px: { xs: 2, sm: 4 },
          textAlign: 'center',
          borderRadius: { xs: 2, md: 4 },
          mb: { xs: 4, md: 8 },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Cg fill-opacity=\'0.1\'%3E%3Cpolygon fill=\'%23ffffff\' points=\'50 0 60 40 100 50 60 60 50 100 40 60 0 50 40 40\'/%3E%3C/g%3E%3C/svg%3E") repeat',
            opacity: 0.1,
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography 
            variant="h1" 
            component="h1" 
            gutterBottom
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
              fontWeight: 800,
              background: 'linear-gradient(45deg, #ffffff, #f0f0f0)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
            }}
          >
            The Culinary Chronicles
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              mb: 3, 
              opacity: 0.95,
              fontSize: { xs: '1.2rem', sm: '1.5rem' },
              fontWeight: 300,
            }}
          >
            Discover amazing recipes, cooking tips, and culinary adventures
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              maxWidth: 700, 
              mx: 'auto', 
              opacity: 0.9,
              fontSize: { xs: '1rem', sm: '1.1rem' },
              lineHeight: 1.6,
              px: { xs: 2, sm: 0 },
            }}
          >
            From comfort food classics to international cuisine, explore our collection 
            of carefully crafted recipes that will inspire your next kitchen adventure.
          </Typography>
        </Box>
      </Box>

      {/* Blog Posts Section */}
      {posts.length === 0 ? (
        <Alert 
          severity="info" 
          sx={{ 
            mt: 4,
            borderRadius: 3,
            fontSize: '1.1rem',
            py: 3,
          }}
        >
          No blog posts found. Check back soon for delicious new content!
        </Alert>
      ) : (
        <>
          <Box sx={{ mb: { xs: 3, md: 6 } }}>
            <Typography 
              variant="h3" 
              component="h2" 
              sx={{
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                fontWeight: 700,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textAlign: 'center',
                mb: 2,
              }}
            >
              Latest Recipes & Stories
            </Typography>
            <Box 
              sx={{ 
                width: 100, 
                height: 4, 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                mx: 'auto',
                borderRadius: 2,
              }} 
            />
          </Box>
          
          <Box 
            sx={{ 
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                lg: 'repeat(3, 1fr)',
              },
              gap: { xs: 3, sm: 4, md: 4 },
            }}
          >
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </Box>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              mt: { xs: 4, md: 8 },
              mb: 2,
            }}>
              <Pagination
                count={pagination.pages}
                page={pagination.current}
                onChange={handlePageChange}
                color="primary"
                size="large"
                showFirstButton
                showLastButton
                sx={{
                  '& .MuiPaginationItem-root': {
                    fontSize: '1.1rem',
                    fontWeight: 600,
                  },
                  '& .Mui-selected': {
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  },
                }}
              />
            </Box>
          )}

          {/* Stats */}
          <Box sx={{ 
            textAlign: 'center', 
            mt: 3, 
            opacity: 0.7,
            borderTop: '1px solid',
            borderColor: 'divider',
            pt: 3,
          }}>
            <Typography variant="body2" sx={{ fontSize: '1rem' }}>
              Showing {posts.length} of {pagination.total} delicious recipes
            </Typography>
          </Box>
        </>
      )}
    </Box>
  )
}

export default HomePage
