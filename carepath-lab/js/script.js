// CarePath Lab - JavaScript per funzionalità aggiuntive

console.log('CarePath Lab - sito caricato con successo!');

// Animazione smooth scroll per i link di navigazione
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Aggiungi effetto di caricamento
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});