import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './Navbar.jsx'
import './styles/main.css'
import HeroSection from './HeroSection.jsx'
import AproposSection from './AproposSection.jsx'
import Events from './Events.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <HeroSection />
    <AproposSection />
    <Events />
  </StrictMode>,
)
