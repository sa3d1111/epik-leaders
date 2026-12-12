import React from 'react'
import './styles/navbar.css'
import { Link } from 'react-router-dom'
import logo from './images/logo/logo.png'
function Navbar() {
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
      <img className='logo' src={logo} alt="Logo"></img>
      <div className='nav-links'>
        {Navlinks.map((link)=>( <Link to={link.to} className='link-font'>{link.nom}</Link> 
        ))} 
        
      </div>
        
           
      <Link to='/contact' className='btn'><h1>Nous Rejoindre</h1></Link>
    </div>
    
  </> 
  )
}

export default Navbar