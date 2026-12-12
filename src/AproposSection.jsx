import React, { useState,useEffect } from 'react'
import './styles/apropos.css'
function AproposSection() {
  useEffect(() => {
    document.title = "À propos";
  }, [])
  const Cards = [
    {titre : "Connecter", desc : "Créer un réseau dynamique et solidaire entre les étudiants de la FSBM à travers des rencontres, échanges et débats.", id : "card1"},
    {titre : "Inspirer", desc : "Organiser des conférences, ateliers et talks inspirants pour développer le leadership, l'esprit critique et l'art oratoire.",id : "card2"},
    {titre : "Agir", desc : "Concrétiser des projets à fort impact social, culturel et associatif au sein de la faculté et en dehors.", id : "card3"}
  ]
  const [active, setActive] = useState(null)
  const handleMouseEnter = (id) => {
        setActive(id)
  }
  const handleMouseLeave = () => {
        setActive(null)
}
  return (
    <section id='apropos'>
      <div className='apropos-inner'> 
        <h1>QUI SOMMES-NOUS ?</h1>
        <h2>Former les leaders de demain à la FSBM</h2>
        <p>Epik Leaders est un club étudiant de la Faculté des Sciences Ben M'Sick dédié au
           développement personnel, au leadership et à l'art oratoire. Notre mission est
           d'offrir aux étudiants un espace d'échange, de formation et d'action.</p>
      </div>
      <div className='grid'>
         {Cards.map(card=>(
             <div key={card.id} className={`${card.id} ${active === card.id ? "active" : ""}`} onMouseEnter={() => handleMouseEnter(card.id)} onMouseLeave={()=>handleMouseLeave(card.id)} >
                <h1> {card.titre} </h1>
                <p> {card.desc} </p>
             </div>
         ))}
      </div>
    </section>
  )
}

export default AproposSection
