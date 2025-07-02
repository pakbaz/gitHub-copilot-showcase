import { Alert, AlertTitle, Box, Button, Typography, Container } from '@mui/material'
import { Refresh, ErrorOutline, Restaurant } from '@mui/icons-material'

interface ErrorMessageProps {
  message: string
  onRetry?: () => void
  variant?: 'inline' | 'page'
}

const ErrorMessage = ({ message, onRetry, variant = 'inline' }: ErrorMessageProps) => {
  if (variant === 'page') {
    return (
      <Container maxWidth="sm">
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
              mb: 4,
              p: 3,
              borderRadius: '50%',
              backgroundColor: 'error.light',
              color: 'white',
              animation: 'shake 0.8s ease-in-out',
              '@keyframes shake': {
                '0%, 100%': { transform: 'translateX(0)' },
                '25%': { transform: 'translateX(-5px)' },
                '75%': { transform: 'translateX(5px)' },
              },
            }}
          >
            <ErrorOutline sx={{ fontSize: '4rem' }} />
            <Restaurant
              sx={{
                position: 'absolute',
                top: -8,
                right: -8,
                fontSize: '1.5rem',
                backgroundColor: 'background.paper',
                borderRadius: '50%',
                p: 0.5,
                color: 'error.main',
              }}
            />
          </Box>
          
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 600,
              color: 'error.main',
              mb: 2,
            }}
          >
            Kitchen Mishap!
          </Typography>
          
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              mb: 4,
              maxWidth: 400,
              lineHeight: 1.6,
            }}
          >
            {message}
          </Typography>

          {onRetry && (
            <Button
              variant="contained"
              color="error"
              size="large"
              startIcon={<Refresh />}
              onClick={onRetry}
              sx={{
                borderRadius: 3,
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: '0 4px 14px rgba(229, 62, 62, 0.3)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 24px rgba(229, 62, 62, 0.4)',
                },
              }}
            >
              Try Again
            </Button>
          )}
          
          <Typography
            variant="body2"
            sx={{
              mt: 3,
              color: 'text.disabled',
              fontStyle: 'italic',
            }}
          >
            Don't worry, even the best chefs have kitchen accidents!
          </Typography>
        </Box>
      </Container>
    )
  }

  return (
    <Box sx={{ py: 4 }}>
      <Alert 
        severity="error"
        sx={{
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'error.light',
          '& .MuiAlert-icon': {
            fontSize: '1.5rem',
          },
        }}
      >
        <AlertTitle sx={{ fontWeight: 600 }}>
          Oops! Something went wrong
        </AlertTitle>
        <Typography variant="body2" sx={{ mb: onRetry ? 2 : 0 }}>
          {message}
        </Typography>
        {onRetry && (
          <Button
            variant="outlined"
            color="error"
            size="small"
            startIcon={<Refresh />}
            onClick={onRetry}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-1px)',
                boxShadow: '0 4px 12px rgba(229, 62, 62, 0.2)',
              },
            }}
          >
            Try Again
          </Button>
        )}
      </Alert>
    </Box>
  )
}

export default ErrorMessage
