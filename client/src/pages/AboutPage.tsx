import { Typography, Box, Paper, Avatar, Container } from '@mui/material'
import { Restaurant, Favorite, MenuBook, Star, People } from '@mui/icons-material'

const AboutPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4, px: { xs: 2, sm: 3 } }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
          color: 'white',
          py: { xs: 6, md: 8 },
          px: { xs: 3, md: 6 },
          textAlign: 'center',
          borderRadius: 4,
          mb: 6,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography 
            variant="h1" 
            component="h1" 
            gutterBottom
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
              fontFamily: '"Playfair Display", serif',
              fontWeight: 700,
              mb: 3,
              textShadow: '0 4px 8px rgba(0,0,0,0.3)',
            }}
          >
            About The Culinary Chronicles
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              opacity: 0.95,
              fontSize: { xs: '1.2rem', sm: '1.5rem' },
              fontWeight: 400,
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.4,
            }}
          >
            Sharing the love of cooking, one recipe at a time
          </Typography>
        </Box>
      </Box>

      {/* Main Content Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
          gap: { xs: 4, lg: 6 },
          alignItems: 'start',
        }}
      >
        {/* Main Content */}
        <Box>
          <Typography 
            variant="h3" 
            component="h2" 
            gutterBottom
            sx={{
              fontSize: { xs: '2rem', sm: '2.5rem' },
              fontFamily: '"Playfair Display", serif',
              fontWeight: 600,
              color: 'primary.main',
              mb: 4,
            }}
          >
            Our Story
          </Typography>
          
          <Box sx={{ '& p': { mb: 3, lineHeight: 1.7, fontSize: '1.1rem' } }}>
            <Typography variant="body1" paragraph>
              Welcome to The Culinary Chronicles, where every dish tells a story and every recipe 
              is a journey waiting to be explored. Founded in 2025, our blog is dedicated to 
              sharing the passion for cooking with food enthusiasts around the world.
            </Typography>
            <Typography variant="body1" paragraph>
              From traditional family recipes passed down through generations to innovative 
              fusion creations, we believe that cooking is an art form that brings people 
              together. Our mission is to inspire home cooks of all skill levels to experiment, 
              learn, and create memorable dining experiences.
            </Typography>
            <Typography variant="body1" paragraph>
              Each recipe in our collection is carefully tested and photographed to ensure 
              you have everything you need to recreate these delicious dishes in your own 
              kitchen. We focus on using fresh, quality ingredients and provide clear, 
              step-by-step instructions that make cooking accessible and enjoyable.
            </Typography>
          </Box>

          <Typography 
            variant="h4" 
            component="h3" 
            gutterBottom 
            sx={{ 
              mt: 5, 
              mb: 3,
              fontSize: { xs: '1.8rem', sm: '2rem' },
              fontFamily: '"Playfair Display", serif',
              color: 'primary.main',
            }}
          >
            What You'll Find Here
          </Typography>
          
          <Typography variant="body1" paragraph sx={{ mb: 3, fontSize: '1.1rem' }}>
            Our blog features a diverse range of content including:
          </Typography>
          
          <Box 
            component="ul" 
            sx={{ 
              pl: 0, 
              mb: 4,
              listStyle: 'none',
              '& li': {
                display: 'flex',
                alignItems: 'flex-start',
                mb: 2,
                fontSize: '1.05rem',
                lineHeight: 1.6,
              }
            }}
          >
            <li>
              <Star sx={{ color: 'primary.main', mr: 2, mt: 0.5, fontSize: '1.2rem' }} />
              Detailed recipe guides with professional photography
            </li>
            <li>
              <Star sx={{ color: 'primary.main', mr: 2, mt: 0.5, fontSize: '1.2rem' }} />
              Cooking tips and techniques from experienced chefs
            </li>
            <li>
              <Star sx={{ color: 'primary.main', mr: 2, mt: 0.5, fontSize: '1.2rem' }} />
              Seasonal ingredient spotlights and menu planning
            </li>
            <li>
              <Star sx={{ color: 'primary.main', mr: 2, mt: 0.5, fontSize: '1.2rem' }} />
              Kitchen equipment reviews and recommendations
            </li>
            <li>
              <Star sx={{ color: 'primary.main', mr: 2, mt: 0.5, fontSize: '1.2rem' }} />
              Stories behind traditional dishes and their cultural significance
            </li>
          </Box>
        </Box>

        {/* Sidebar */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Mission Card */}
          <Paper 
            elevation={0} 
            sx={{ 
              p: 4, 
              background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #8B4513, #A0522D)',
              }
            }}
          >
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
                  mx: 'auto',
                  mb: 2,
                  boxShadow: '0 8px 16px rgba(139, 69, 19, 0.3)',
                }}
              >
                <Restaurant sx={{ fontSize: 40 }} />
              </Avatar>
              <Typography 
                variant="h5" 
                gutterBottom
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 600,
                  color: 'primary.main',
                }}
              >
                Our Mission
              </Typography>
            </Box>
            <Typography 
              variant="body2" 
              sx={{ 
                textAlign: 'center',
                lineHeight: 1.6,
                fontSize: '1rem',
                color: 'text.secondary',
              }}
            >
              To inspire and empower home cooks to create delicious, memorable meals 
              that bring joy to their tables and connect them with the rich traditions 
              of global cuisine.
            </Typography>
          </Paper>

          {/* Values Card */}
          <Paper 
            elevation={0} 
            sx={{ 
              p: 4,
              background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
            }}
          >
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                textAlign: 'center',
                fontFamily: '"Playfair Display", serif',
                fontWeight: 600,
                color: 'primary.main',
                mb: 3,
              }}
            >
              Why We Cook
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Favorite sx={{ color: '#ff6b6b', fontSize: '1.5rem' }} />
                <Typography variant="body2" sx={{ fontSize: '1rem', lineHeight: 1.5 }}>
                  Cooking is an expression of love and creativity
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <People sx={{ color: 'primary.main', fontSize: '1.5rem' }} />
                <Typography variant="body2" sx={{ fontSize: '1rem', lineHeight: 1.5 }}>
                  Food connects us to our heritage and culture
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <MenuBook sx={{ color: 'secondary.main', fontSize: '1.5rem' }} />
                <Typography variant="body2" sx={{ fontSize: '1rem', lineHeight: 1.5 }}>
                  Every meal is an opportunity to create memories
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>

      {/* Call to Action */}
      <Box
        sx={{
          mt: 8,
          p: { xs: 4, md: 6 },
          background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
          borderRadius: 4,
          textAlign: 'center',
          border: '1px solid',
          borderColor: 'divider',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #8B4513, #A0522D)',
          }
        }}
      >
        <Typography 
          variant="h4" 
          gutterBottom
          sx={{
            fontSize: { xs: '1.8rem', sm: '2.2rem' },
            fontFamily: '"Playfair Display", serif',
            fontWeight: 600,
            color: 'primary.main',
            mb: 3,
          }}
        >
          Join Our Culinary Community
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary" 
          sx={{ 
            mb: 3, 
            maxWidth: 600, 
            mx: 'auto',
            fontSize: '1.1rem',
            lineHeight: 1.6,
          }}
        >
          Whether you're a seasoned chef or just starting your cooking journey, 
          we invite you to explore our recipes, share your creations, and become 
          part of our growing community of food lovers.
        </Typography>
        <Typography 
          variant="body2" 
          color="text.secondary"
          sx={{
            fontSize: '1rem',
            fontStyle: 'italic',
          }}
        >
          Have a recipe to share or a cooking question? We'd love to hear from you!
        </Typography>
      </Box>
    </Container>
  )
}

export default AboutPage
