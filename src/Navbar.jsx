import React from 'react'
import './styles/navbar.css'
function Navbar() {
  return (
  <>  
    <div className='navbar'>
      <img className='logo' src='./src/images/logo/logo.png' alt="Logo"></img>
      <div className='nav-links'>
         
        <h1>
          <a href="#">Accueil</a>
        </h1>
        <h1>
          <a href="#apropos">À propos</a>
        </h1>
        <h1>
          <a href="#">Événements</a>
        </h1>

        <h1>
          <a href="#">Bureau</a>
        </h1>
        <h1>
          <a href="#">Contact</a>
        </h1>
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