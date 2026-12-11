import React from 'react'
import './styles/navbar.css'
import { Link } from 'react-router-dom'
function Navbar() {
  const Navlinks = [
    {nom : "Accueil", to : "/"},
    {nom : "À propos", to : "/about"},
    {nom : "Evenements", to : "/events"},
    {nom : "Bureau", to : "/bureau"},
    {nom : "Contact", to : "#"},
  ]
  return (
  <>  
    <div className='navbar'>
      <img className='logo' src='./src/images/logo/logo.png' alt="Logo"></img>
      <div className='nav-links'>
        {Navlinks.map((link)=>( <Link to={link.to} className='link-font'>{link.nom}</Link> 
        ))} 
        
      </div>
        
        <div className="btn">
           <p className='btn-hover'>
             <a href='#'>Nous Rejoindre</a>
           </p>
        </div>
    </div>
    
  </> 
  )
}

export default Navbar