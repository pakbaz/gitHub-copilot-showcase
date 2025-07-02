import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Typography, Box, Chip, Button, Divider, Container, Paper } from '@mui/material'
import { ArrowBack, Person, CalendarToday, Share, Favorite } from '@mui/icons-material'
import ReactMarkdown from 'react-markdown'
import { format } from 'date-fns'
import { blogApi } from '../services/api'
import { BlogPost } from '../types'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPost = async () => {
    if (!slug) {
      setError('Invalid post URL')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const fetchedPost = await blogApi.getPost(slug)
      setPost(fetchedPost)
    } catch (err) {
      setError('Failed to load blog post. It may have been removed or the URL is incorrect.')
      console.error('Error fetching post:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPost()
  }, [slug])

  if (loading) {
    return <LoadingSpinner message="Loading recipe..." />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchPost} />
  }

  if (!post) {
    return <ErrorMessage message="Post not found" />
  }

  const formattedDate = format(new Date(post.createdAt), 'MMMM dd, yyyy')

  return (
    <Box sx={{ maxWidth: '900px', mx: 'auto', px: { xs: 2, sm: 3, md: 0 } }}>
      {/* Back button */}
      <Button
        component={Link}
        to="/"
        startIcon={<ArrowBack />}
        sx={{ 
          mb: { xs: 2, md: 3 },
          borderRadius: 3,
          px: 3,
          py: 1,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          '&:hover': {
            background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
            transform: 'translateY(-2px)',
          },
          transition: 'all 0.3s ease',
        }}
      >
        Back to all recipes
      </Button>

      {/* Hero Image */}
      {post.image && (
        <Box
          sx={{
            width: '100%',
            height: { xs: 250, sm: 350, md: 450 },
            backgroundImage: `url(${post.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: { xs: 2, md: 4 },
            mb: { xs: 3, md: 4 },
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 100%)',
            },
          }}
        />
      )}

      {/* Post Header */}
      <Box sx={{ mb: { xs: 3, md: 4 } }}>
        <Typography 
          variant="h1" 
          component="h1" 
          gutterBottom
          sx={{
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            fontWeight: 800,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1.2,
            mb: 2,
          }}
        >
          {post.title}
        </Typography>
        
        <Typography 
          variant="body1" 
          color="text.secondary" 
          sx={{ 
            mb: 3, 
            fontSize: { xs: '1rem', sm: '1.1rem' },
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          {post.description}
        </Typography>

        {/* Post Meta */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: { xs: 2, sm: 3 }, 
          mb: 3,
          flexWrap: 'wrap',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Person sx={{ color: 'text.secondary', fontSize: 20 }} />
            <Chip 
              label={post.author} 
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontWeight: 600,
                '& .MuiChip-label': {
                  px: 2,
                },
              }}
            />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarToday sx={{ color: 'text.secondary', fontSize: 20 }} />
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              {formattedDate}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: { xs: 3, md: 4 } }} />
      </Box>

      {/* Post Content */}
      <Box
        sx={{
          '& h1, & h2, & h3, & h4, & h5, & h6': {
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            mt: { xs: 2, md: 3 },
            mb: { xs: 1, md: 2 },
            color: 'text.primary',
          },
          '& h1': { fontSize: { xs: '2rem', md: '2.5rem' } },
          '& h2': { fontSize: { xs: '1.5rem', md: '2rem' } },
          '& h3': { fontSize: { xs: '1.25rem', md: '1.5rem' } },
          '& p': {
            lineHeight: 1.8,
            mb: 2,
            fontSize: { xs: '1rem', sm: '1.1rem' },
            color: 'text.primary',
          },
          '& ul, & ol': {
            mb: 2,
            pl: { xs: 2, md: 3 },
          },
          '& li': {
            mb: 1,
            lineHeight: 1.7,
            fontSize: { xs: '1rem', sm: '1.1rem' },
          },
          '& blockquote': {
            borderLeft: '4px solid',
            borderColor: 'primary.main',
            pl: { xs: 2, md: 3 },
            py: 2,
            my: 3,
            backgroundColor: 'grey.50',
            fontStyle: 'italic',
            borderRadius: '0 8px 8px 0',
          },
          '& code': {
            backgroundColor: 'grey.100',
            px: 1,
            py: 0.5,
            borderRadius: 1,
            fontSize: '0.9rem',
            fontFamily: 'monospace',
          },
          '& pre': {
            backgroundColor: 'grey.900',
            color: 'white',
            p: { xs: 2, md: 3 },
            borderRadius: 2,
            overflow: 'auto',
            my: 2,
            fontSize: { xs: '0.85rem', md: '0.9rem' },
          },
          '& img': {
            maxWidth: '100%',
            height: 'auto',
            borderRadius: 2,
            my: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          },
          '& strong': {
            fontWeight: 700,
            color: 'primary.main',
          },
        }}
      >
        <ReactMarkdown>{post.content || 'No content available.'}</ReactMarkdown>
      </Box>

      {/* Footer */}
      <Divider sx={{ my: { xs: 4, md: 6 } }} />
      <Box sx={{ 
        textAlign: 'center', 
        py: { xs: 3, md: 4 },
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        borderRadius: { xs: 2, md: 4 },
        color: 'white',
        mb: 4,
      }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
          Ready to cook?
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            mb: 3,
            opacity: 0.9,
            fontSize: { xs: '1rem', sm: '1.1rem' },
          }}
        >
          We'd love to see your creation! Share your cooking adventures with us.
        </Typography>
        <Button
          component={Link}
          to="/"
          variant="contained"
          size="large"
          sx={{
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(255,255,255,0.3)',
            color: 'white',
            px: 4,
            py: 1.5,
            borderRadius: 3,
            fontWeight: 600,
            '&:hover': {
              background: 'rgba(255,255,255,0.3)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          Explore More Recipes
        </Button>
      </Box>
    </Box>
  )
}

export default BlogPostPage
