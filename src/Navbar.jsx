import React, { useState } from 'react'
import './styles/navbar.css'
import { Link } from 'react-router-dom'
import Logo from './images/logo/logo.png'
function Navbar() {
  const [open, setOpen] = useState(false)
  const Navlinks = [
    {nom : "Accueil", to : "/"},
    {nom : "À propos", to : "/about"},
    {nom : "Evenements", to : "/events"},
    {nom : "Bureau", to : "/bureau"},
    {nom : "Contact", to : "/contact"},
  ]
  return (
  <>  
    <div className='navbar'>
      <img className='logo' src={Logo} alt="Logo"></img>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {Navlinks.map((link)=>( <Link key={link.to} to={link.to} className='link-font' onClick={() => setOpen(false)}>{link.nom}</Link> 
        ))} 
        
      </div>
        
           
      <Link to='/contact' className='btn' onClick={() => setOpen(false)}><h1>Nous Rejoindre</h1></Link>
      <button
        className={`menu-toggle ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label='Menu'
        aria-expanded={open}
      >
        <span></span><span></span><span></span>
      </button>
    </div>
    
  </> 
  )
}

export default Navbar