import { Box, CircularProgress, Typography, Skeleton } from '@mui/material'
import { Restaurant } from '@mui/icons-material'

interface LoadingSpinnerProps {
  message?: string
  variant?: 'spinner' | 'skeleton'
}

const LoadingSpinner = ({ message = 'Loading delicious content...', variant = 'spinner' }: LoadingSpinnerProps) => {
  if (variant === 'skeleton') {
    return (
      <Box sx={{ p: 3 }}>
        {/* Hero skeleton */}
        <Skeleton 
          variant="rectangular" 
          width="100%" 
          height={300} 
          sx={{ 
            borderRadius: 3, 
            mb: 4,
            animation: 'wave'
          }} 
        />
        
        {/* Blog cards skeleton */}
        <Box 
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            },
            gap: 3,
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Box key={item} sx={{ borderRadius: 3, overflow: 'hidden' }}>
              <Skeleton 
                variant="rectangular" 
                width="100%" 
                height={200} 
                sx={{ animation: 'wave' }} 
              />
              <Box sx={{ p: 2 }}>
                <Skeleton 
                  variant="text" 
                  sx={{ fontSize: '1.5rem', mb: 1, animation: 'wave' }} 
                />
                <Skeleton 
                  variant="text" 
                  sx={{ fontSize: '1rem', mb: 1, animation: 'wave' }} 
                />
                <Skeleton 
                  variant="text" 
                  width="60%" 
                  sx={{ fontSize: '1rem', animation: 'wave' }} 
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    )
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        textAlign: 'center',
        py: 8,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
        }}
      >
        <CircularProgress
          size={80}
          thickness={3}
          sx={{
            color: 'primary.main',
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round',
            }
          }}
        />
        <Restaurant
          sx={{
            position: 'absolute',
            fontSize: '2rem',
            color: 'primary.main',
            animation: 'pulse 1.5s ease-in-out infinite',
            '@keyframes pulse': {
              '0%': {
                transform: 'scale(1)',
                opacity: 1,
              },
              '50%': {
                transform: 'scale(1.1)',
                opacity: 0.7,
              },
              '100%': {
                transform: 'scale(1)',
                opacity: 1,
              },
            },
          }}
        />
      </Box>
      <Typography
        variant="h6"
        sx={{
          color: 'text.secondary',
          fontWeight: 500,
          animation: 'fadeInOut 2s ease-in-out infinite',
          '@keyframes fadeInOut': {
            '0%, 100%': { opacity: 0.7 },
            '50%': { opacity: 1 },
          },
        }}
      >
        {message}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: 'text.disabled',
          mt: 1,
          fontStyle: 'italic',
        }}
      >
        Preparing something amazing for you...
      </Typography>
    </Box>
  )
}

export default LoadingSpinner
