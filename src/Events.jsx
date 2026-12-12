import React, { useEffect, useState } from 'react'
import './styles/events.css'
import { Link } from 'react-router-dom'

function Events() {
  useEffect(()=>{
  document.title = "ÉVÉNEMENTS "},[])
  const images = [
    {name : "image1",src : "./src/images/photos/photo1.jpg", id:1},
    {name : "image2",src : "./src/images/photos/photo2.jpg", id:2},
    {name : "image3",src : "./src/images/photos/photo3.jpg", id:3},
    {name : "image4",src : "./src/images/photos/photo4.jpg", id:4},
    {name : "image5",src : "./src/images/photos/photo5.jpg", id:5},
    {name : "image6",src : "./src/images/photos/photo6.jpg", id:6}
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
