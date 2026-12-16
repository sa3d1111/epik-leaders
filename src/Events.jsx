import React, { useEffect, useState } from 'react'
import './styles/events.css'
import { Link } from 'react-router-dom'
import photo1 from './images/photos/photo1.jpg'
import photo2 from './images/photos/photo2.jpg'
import photo3 from './images/photos/photo3.jpg'
import photo4 from './images/photos/photo4.jpg'
import photo5 from './images/photos/photo5.jpg'
import photo6 from './images/photos/photo6.jpg'

function Events() {
  useEffect(()=>{
  document.title = "ÉVÉNEMENTS "},[])
  const images = [
    {name : "image1",src : photo1, id:1},
    {name : "image2",src : photo2, id:2},
    {name : "image3",src : photo3, id:3},
    {name : "image4",src : photo4, id:4},
    {name : "image5",src : photo5, id:5},
    {name : "image6",src : photo6, id:6}
  ]
  const [active_event,setActiveEv] = useState(null)
  const handleMouseEnter = e =>{
    setActiveEv(e)
  } 
  const handleMouseLeave = ()=>{
    setActiveEv(null)
  } 
  return (
    <section id="events">
      <h1>NOS ÉVÉNEMENTS</h1>
      <h2>Des moments forts pour grandir à la FSBM</h2>
      <p>Découvrez en images les temps forts d’Epik Leaders à la Faculté des Sciences Ben M'Sick : ateliers d’art oratoire, conférences inspirantes et rencontres étudiantes qui transforment les idées en action.</p>
      <div className="grid-event"> 
        {
          images.map((image)=>{return(
            <div className={`img${image.id} ${active_event === image.id?"active-event":""}`} onMouseEnter={()=>handleMouseEnter(image.id)} onMouseLeave={handleMouseLeave}>
              <img className={image.name} src={image.src} ></img>
            </div>
          )})
        }
      </div>
      
      <div className='to-bureau'>
        <h1>Pour Voir Le BUREAU EXÉCUTIF De Epik Leaders</h1>
        <div className="btn-bureau">
          <Link to='/bureau' className='link' >Cliquer ICI</Link>
        </div>
      </div>
    </section>
  )
}

export default Events
