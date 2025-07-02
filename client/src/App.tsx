import { Routes, Route } from 'react-router-dom'
import { Container } from '@mui/material'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import BlogPostPage from './pages/BlogPostPage'
import AboutPage from './pages/AboutPage'

function App() {
  return (
    <div className="App">
      <Header />
      <Container maxWidth="lg" component="main" sx={{ minHeight: 'calc(100vh - 200px)', py: 4 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:slug" element={<BlogPostPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </Container>
      <Footer />
    </div>
  )
}

export default App
