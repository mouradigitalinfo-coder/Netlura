import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        if (profileIcon) {
            let srcToUse = imagemPerfil;
            // se for URL externa, data: ou blob:, usa direto
            if (!/^(https?:)|^data:|^blob:|^\.\.|^\//.test(imagemPerfil)) {
                // se já contém 'assets/' sem prefixo, prefixa '../'
                if (imagemPerfil.includes('assets/')) srcToUse = `../${imagemPerfil}`;
                else srcToUse = `../assets/${imagemPerfil}`;
            }
            profileIcon.src = srcToUse;
        }
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
