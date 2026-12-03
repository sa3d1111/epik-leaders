import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './Navbar.jsx'
import './styles/main.css'
import HeroSection from './HeroSection.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <hr></hr>
    <HeroSection />
  </StrictMode>,
)
