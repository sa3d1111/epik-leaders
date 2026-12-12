import React from 'react'
import './styles/hero.css'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
export default function HeroSection() {
  useEffect(()=>{
  document.title = "Epik Leaders - FSBM"},[])
  return (
    <div className='hero-section'>
        <div className="badge">
           <p>"Connecter • Inspirer • Agir"</p> 
        </div>
        
        <h1>Epik Leaders - FSBM</h1>
        <p>Développe ton leadership, maîtrise l'art oratoire et libère ton potentiel au sein de la Faculté des Sciences Ben M'Sick.</p>
        <div className='btn-hero'>
          <Link to='/events' className='event'>Découvrir Nos Événements</Link>
          <Link to='/about' className='plus'>En savoir plus</Link>
        </div>
    </div>
  )
}
