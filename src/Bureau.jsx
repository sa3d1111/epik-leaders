import React from 'react'
import './styles/bureau.css'
function Bureau() {
  const bureau = [
  {
    id: 1,
    name: "ELMARSANI Yasser",
    role: "Président(e)",
  },
  {
    id: 2,
    name: "BOUTFADIN Hiba",
    role: "Vice-présidente",
  },
  {
    id: 3,
    name: "EL JAMALI Anass",
    role: "Secrétaire général(e)",
  },
  {
    id: 4,
    name: "SOUITER Zineb",
    role: "Responsable RH",
  },
  {
    id: 5,
    name: "EL MAJDI-IDRISSI Hiba",
    role: "Responsable Média",
  },
  {
    id: 6,
    name: "OUMZIL Yassine",
    role: "Responsable Logistique et événement",
  },
  {
    id: 7,
    name: "OUARDANI Meryem",
    role: "Responsable Sponsoring",
  },
  {
    id: 8,
    name: "EL HANCHI Abdellah",
    role: "Responsable Marketing",
  },
];
  return (
    <section className="bureau">
      <h1>BUREAU EXÉCUTIF • 2026–2027</h1>
      <h2>L’équipe d’Epik Leaders FSBM</h2>
      <p>Découvrez l’équipe dirigeante d’Epik Leaders FSBM pour le mandat 2026–2027 : huit étudiants engagés de la Faculté des Sciences Ben M'Sick qui coordonnent nos projets, animent la vie associative et portent notre vision du leadership au quotidien</p>
    </section>
  )
}

export default Bureau
