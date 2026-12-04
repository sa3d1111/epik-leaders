import React from 'react'
import './styles/hero.css'
export default function HeroSection() {
  return (
    <div className='hero-section'>
        <div className="badge">
           <p>"Connecter • Inspirer • Agir"</p> 
        </div>
        
        <h1>Epik Leaders - FSBM</h1>
        <p>Développe ton leadership, maîtrise l'art oratoire et libère ton potentiel au sein de la Faculté des Sciences Ben M'Sick.</p>
        <div className='btn-hero'>
          <h2 className='event'>
            <a href="#events">Découvrir nos événements</a>
          </h2>
          <h2 className='plus'>
            <a href="#apropo">En savoir plus</a>
          </h2>
        </div>
    </div>
  )
}
