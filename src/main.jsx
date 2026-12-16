import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './Navbar.jsx'
import './styles/main.css'
import HeroSection from './HeroSection.jsx'
import AproposSection from './AproposSection.jsx'
import Events from './Events.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Bureau from './Bureau.jsx'
import Contact from './Contact.jsx'
import './styles/mobile.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
         <Navbar />
         <Routes>
            <Route path='/' element={<HeroSection />}></Route>
            <Route path='/about' element={<AproposSection />}></Route>
            <Route path='/events' element={<Events />}></Route>
            <Route path ='/bureau' element={<Bureau />}></Route>
            <Route path = '/contact' element={<Contact/>}></Route>
         </Routes>
      </BrowserRouter>
  </StrictMode>,
)
