import { useState } from "react";
import "./styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    sujet: "Adhésion",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nom.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSent(true);
    setFormData({ nom: "", email: "", sujet: "Adhésion", message: "" });
  };
  console.log(formData)
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-info">
          <h2 className="contact-title">CONTACTEZ-NOUS</h2>
          <p className="contact-subtitle">
            Une question sur nos événements, un partenariat ou envie de rejoindre l’aventure Epik Leaders ? Écris-nous directement.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-label">Lieu :</span>
              <span>Faculté des Sciences Ben M’Sick (FSBM), Casablanca</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Email :</span>
              <a href="mailto:epikleaders.fsbm@gmail.com">epikleaders.fsbm@gmail.com</a>
            </div>
          </div>

          <div className="contact-socials">
            <a href="https://instagram.com/epikleaders.fsbm" target="_blank" rel="noreferrer" className="social-link">
              Instagram
            </a>
            <a href="https://chat.whatsapp.com/BagFhp7VfSb7uBmg7p9zhV" target="_blank" rel="noreferrer" className="social-link">
              Whatsapp
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nom"
            placeholder="Nom complet"
            value={formData.nom}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Adresse email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <select name="sujet" value={formData.sujet} onChange={handleChange}>
            <option value="Adhésion">Rejoindre Epik Leaders</option>
            <option value="Partenariat">Sponsoring & Partenariat</option>
            <option value="Événement">Question sur un événement</option>
            <option value="Autre">Autre</option>
          </select>
          <textarea
            name="message"
            rows="4"
            placeholder="Ton message..."
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="contact-btn">
            Envoyer le message
          </button>

          {sent && (
            <p className="contact-success">
              Message envoyé avec succès ! Le bureau te répondra bientôt.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;