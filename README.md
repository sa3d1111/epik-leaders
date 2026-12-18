# Epik Leaders FSBM

Site web officiel de l'association **Epik Leaders** à la Faculté des Sciences Ben M'Sick (FSBM), Université Hassan II de Casablanca. Le projet présente l'identité du club, ses événements, le bureau exécutif (2026–2027) et un formulaire de contact interactif.

- **Démo en ligne :** https://epik-leaders.netlify.app
- **Charte graphique :** Bleu pétrole (`#003B5C`), Rouge (`#D91E2A`), Blanc (`#FFFFFF`)

## Stack technique

- **React** + **Vite**
- **React Router** (`react-router-dom`)
- **CSS3** (styles par composant + feuille responsive `mobile.css`)

## Architecture du projet

```text
Epik-Leaders/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AproposSection.jsx
│   │   ├── Events.jsx
│   │   ├── Bureau.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   └── mobile.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Fonctionnalités et logique technique

- **Navigation :** Routes et ancres vers les sections principales (`Accueil`, `À propos`, `Événements`, `Bureau`, `Contact`).
- **Bureau exécutif (2026–2027) :** Affichage des membres et filtrage dynamique par recherche via `useState` et `.filter()`.
- **Formulaire de contact :** Centralisation des champs dans un objet `formData` (`nom`, `email`, `sujet`, `message`) avec mise à jour contrôlée (`handleChange`) et préparation à l'envoi vers une API/backend.
- **Suivi d'état :** Utilisation de `useEffect` sur les collections/états dédiés (ex. persistance locale ou file d'envoi) sans déclencher d'effets à chaque frappe.
- **Responsive mobile :** Adaptation des grilles, typographies et espacements via `mobile.css` importé en fin de chaîne de styles.

## Bureau exécutif (2026–2027)

- ELMARSANI Yasser
- BOUTFADIN Hiba
- EL JAMALI Anass
- SOUITER Zineb
- EL MAJDI-IDRISSI Hiba
- OUMZIL Yassine
- OUARDANI Meryem
- EL HANCHI Abdellah

## Installation et exécution

```bash
git clone [https://github.com/sa3d1111/Epik-Leaders.git](https://github.com/sa3d1111/Epik-Leaders.git)
cd Epik-Leaders
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Auteur

**Saad Benbahi** 
