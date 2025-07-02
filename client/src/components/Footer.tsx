import { Box, Typography, Container, Link, IconButton, Divider } from '@mui/material'
import { GitHub, Email, Restaurant, Favorite } from '@mui/icons-material'

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
        color: 'white',
        py: { xs: 4, md: 6 },
        mt: 6,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
        },
      }}
    >
      <Container maxWidth="lg">
        <Box 
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 4,
            alignItems: 'center'
          }}
        >
          {/* Logo and tagline */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Restaurant sx={{ mr: 2, fontSize: '2rem' }} />
              <Typography 
                variant="h6" 
                sx={{ 
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 700,
                  fontSize: { xs: '1.2rem', sm: '1.4rem' }
                }}
              >
                The Culinary Chronicles
              </Typography>
            </Box>
            <Typography 
              variant="body2" 
              sx={{ 
                opacity: 0.9,
                mb: 2,
                maxWidth: 400,
                lineHeight: 1.6
              }}
            >
              Sharing the love of cooking, one recipe at a time. Join our community of food lovers 
              and discover delicious recipes from around the world.
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Made with
              </Typography>
              <Favorite sx={{ fontSize: '1rem', color: '#ff6b6b' }} />
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                for food lovers everywhere
              </Typography>
            </Box>
          </Box>

          {/* Contact and social */}
          <Box sx={{ textAlign: { xs: 'center', md: 'right' } }}>
            <Box sx={{ textAlign: { xs: 'center', md: 'right' } }}>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  mb: 2,
                  fontWeight: 600,
                  fontSize: '1.1rem'
                }}
              >
                Connect With Us
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, justifyContent: { xs: 'center', md: 'flex-end' }, mb: 3 }}>
                <IconButton
                  color="inherit"
                  aria-label="GitHub"
                  component={Link}
                  href="https://github.com"
                  target="_blank"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <GitHub />
                </IconButton>
                <IconButton
                  color="inherit"
                  aria-label="Email"
                  component={Link}
                  href="mailto:hello@culinarychronicles.com"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <Email />
                </IconButton>
              </Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  opacity: 0.8,
                  fontSize: '0.9rem'
                }}
              >
                hello@culinarychronicles.com
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 3, backgroundColor: 'rgba(255,255,255,0.2)' }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography 
            variant="body2" 
            sx={{ 
              textAlign: { xs: 'center', sm: 'left' },
              opacity: 0.8,
              fontSize: '0.9rem'
            }}
          >
            © 2025 The Culinary Chronicles. All rights reserved.
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              textAlign: { xs: 'center', sm: 'right' },
              opacity: 0.7,
              fontSize: '0.8rem',
              fontStyle: 'italic'
            }}
          >
            "Good food is the foundation of genuine happiness" - Auguste Escoffier
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default Footer
