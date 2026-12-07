
import { loadConfigFromFile } from 'vite'
import './style.css'

// Sélection du conteneur principal
const app = document.querySelector('#app')

// Structure complète du site
app.innerHTML = `

    

`        /* ---------- Carousel Équipe ---------- */
const teamTrack = document.getElementById('team-track');
const teamPrev  = document.getElementById('team-prev');
const teamNext  = document.getElementById('team-next');

if (teamTrack && teamPrev && teamNext) {
    const scrollAmount = 300; // largeur approximative d'une carte + gap

    teamPrev.addEventListener('click', () => {
        teamTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    teamNext.addEventListener('click', () => {
        teamTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
}

// ================= FORMULAIRE =================

const contactForm = document.querySelector('#contact-form')
const formMessage = document.querySelector('#form-message')

contactForm.addEventListener('submit', (event) => {

    event.preventDefault()

    formMessage.textContent = 'Merci ! Le formulaire est prêt, mais son envoi doit encore être configuré.'

    contactForm.reset()

})
