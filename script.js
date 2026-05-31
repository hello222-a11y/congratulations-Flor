const confettiWrapper = document.getElementById('confetti');
const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#7209b7', '#4cc9f0', '#ffb703'];

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Propiedades aleatorias
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        confettiWrapper.appendChild(confetti);
    }
}

// Iniciar el confeti al cargar la página
window.onload = createConfetti;