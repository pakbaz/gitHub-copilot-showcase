import { Card, CardMedia, CardContent, Typography, Chip, Box } from '@mui/material'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { BlogPost } from '../types'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import PersonIcon from '@mui/icons-material/Person'

interface BlogCardProps {
  post: BlogPost
}

const BlogCard = ({ post }: BlogCardProps) => {
  const formattedDate = format(new Date(post.createdAt), 'MMM dd, yyyy')

  return (
    <Card
      component={Link}
      to={`/post/${post.slug}`}
      sx={{
        textDecoration: 'none',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        borderRadius: 3,
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        },
        position: 'relative',
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="240"
          image={post.image || '/api/images/placeholder.jpg'}
          alt={post.title}
          loading="lazy"
          sx={{
            objectFit: 'cover',
            transition: 'transform 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
            },
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'rgba(0,0,0,0.7)',
            borderRadius: 2,
            px: 1.5,
            py: 0.5,
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <AccessTimeIcon sx={{ fontSize: 14, color: 'white' }} />
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 500 }}>
            {formattedDate}
          </Typography>
        </Box>
      </Box>
      
      <CardContent 
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          flexDirection: 'column',
          p: 3,
          pb: 2,
        }}
      >
        <Typography 
          variant="h5" 
          component="h2" 
          gutterBottom
          sx={{
            fontWeight: 700,
            lineHeight: 1.3,
            mb: 1.5,
            color: 'text.primary',
            fontSize: { xs: '1.1rem', sm: '1.25rem' },
          }}
        >
          {post.title}
        </Typography>
        
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{ 
            flexGrow: 1, 
            mb: 2,
            lineHeight: 1.6,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {post.description}
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 'auto' }}>
          <PersonIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Chip
            label={post.author}
            size="small"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontWeight: 600,
              '& .MuiChip-label': {
                px: 1.5,
              },
            }}
          />
        </Box>
      </CardContent>
    </Card>
  )
}

export default BlogCard
