import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './Navbar.jsx'
import './styles/main.css'
import HeroSection from './HeroSection.jsx'
import AproposSection from './AproposSection.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <HeroSection />
    <AproposSection />
  </StrictMode>,
)
