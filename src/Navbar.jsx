import React from 'react'
import './styles/navbar.css'
function Navbar() {
  const Navlinks = [
    {nom : "Accueil", href : "#"},
    {nom : "À propos", href : "#apropos"},
    {nom : "Evenements", href : "#events"},
    {nom : "Bureau", href : "#"},
    {nom : "Contact", href : "#"},
  ]
  return (
  <>  
    <div className='navbar'>
      <img className='logo' src='./src/images/logo/logo.png' alt="Logo"></img>
      <div className='nav-links'>
        {Navlinks.map((link)=>(
          <h1 key={link.nom}>
            <a href={link.href}>{link.nom}</a>
          </h1>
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