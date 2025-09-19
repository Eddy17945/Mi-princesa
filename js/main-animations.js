// Animaciones principales y efectos de fondo
document.addEventListener('DOMContentLoaded', function() {
    // Crear partículas de fondo
    createBackgroundParticles();
    
    // Inicializar efectos de entrada
    initializePageEffects();
    
    // Configurar animaciones suaves al hacer scroll
    setupSmoothScrollEffects();
});

// Crear partículas flotantes de fondo
function createBackgroundParticles() {
    const particleContainer = document.getElementById('backgroundParticles');
    if (!particleContainer) return;
    
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particleContainer);
    }
    
    // Crear nuevas partículas periódicamente
    setInterval(() => {
        if (document.getElementById('mainContent').style.display !== 'none') {
            createParticle(particleContainer);
        }
    }, 3000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Posición aleatoria en la pantalla
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = (Math.random() * 10 + 5) + 'px';
    
    // Duración aleatoria de la animación
    particle.style.animationDuration = (Math.random() * 6 + 4) + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    // Agregar diferentes tipos de partículas
    const particleTypes = ['💕', '💖', '✨', '🌟', '💫'];
    const randomType = particleTypes[Math.floor(Math.random() * particleTypes.length)];
    particle.textContent = randomType;
    particle.style.fontSize = (Math.random() * 15 + 10) + 'px';
    
    container.appendChild(particle);
    
    // Remover la partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 8000);
}

// Inicializar efectos de entrada de la página
function initializePageEffects() {
    // Efecto de fade-in para secciones cuando se desbloquea
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
    });
}

// Mostrar secciones con animación cuando se desbloquea
function showMainContentWithAnimation() {
    const mainContent = document.getElementById('mainContent');
    const sections = mainContent.querySelectorAll('section');
    
    mainContent.style.display = 'block';
    
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.style.transition = 'all 0.8s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 300);
    });
    
    // Agregar clase para activar animaciones específicas
    setTimeout(() => {
        document.body.classList.add('unlocked');
    }, 500);
}

// Efectos suaves al hacer scroll
function setupSmoothScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        
        // Efecto parallax suave en las secciones
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const isVisible = rect.top < windowHeight && rect.bottom > 0;
            
            if (isVisible) {
                const scrollPercent = (windowHeight - rect.top) / (windowHeight + rect.height);
                const translateY = scrollPercent * 20 - 10;
                section.style.transform = `translateY(${translateY}px)`;
                
                // Efecto de opacidad basado en la visibilidad
                const opacity = Math.max(0.3, Math.min(1, scrollPercent * 2));
                if (!section.classList.contains('time-together-section')) {
                    section.style.opacity = opacity;
                }
            }
        });
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking && document.body.classList.contains('unlocked')) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    });
}

// Efecto de corazones que siguen el cursor
let heartTrail = [];
const maxHearts = 5;

document.addEventListener('mousemove', function(e) {
    if (document.getElementById('lockScreen').style.display === 'none') {
        createHeartTrail(e.clientX, e.clientY);
    }
});

function createHeartTrail(x, y) {
    // Limpiar corazones antiguos
    if (heartTrail.length >= maxHearts) {
        const oldHeart = heartTrail.shift();
        if (oldHeart.parentNode) {
            oldHeart.parentNode.removeChild(oldHeart);
        }
    }
    
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '12px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.opacity = '0.7';
    heart.style.animation = 'fadeOut 1s ease-out forwards';
    heart.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(heart);
    heartTrail.push(heart);
    
    // Remover después de la animación
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
        const index = heartTrail.indexOf(heart);
        if (index > -1) {
            heartTrail.splice(index, 1);
        }
    }, 1000);
}

// Agregar estilo para la animación fadeOut
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        0% {
            opacity: 0.7;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Efectos especiales en días especiales
function checkSpecialDate() {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    
    // Si es el cumpleaños (19/09)
    if (day === 19 && month === 9) {
        addBirthdayEffects();
    }
    
    // Si es San Valentín (14/02)
    if (day === 14 && month === 2) {
        addValentineEffects();
    }
}

function addBirthdayEffects() {
    // Confetti effect
    createConfetti();
    
    // Cambiar algunos textos
    const titleElements = document.querySelectorAll('.section-title');
    titleElements.forEach(title => {
        if (title.textContent.includes('cumpleaños')) {
            title.innerHTML += ' 🎉🎂';
        }
    });
}

function addValentineEffects() {
    // Más corazones
    const extraHearts = 15;
    const particleContainer = document.getElementById('backgroundParticles');
    
    for (let i = 0; i < extraHearts; i++) {
        setTimeout(() => {
            createParticle(particleContainer);
        }, i * 200);
    }
}

function createConfetti() {
    const colors = ['#ff6b9d', '#ff8cc8', '#d63384', '#ffd700', '#40e0d0'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.zIndex = '10000';
            confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s linear forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 4000);
        }, i * 50);
    }
}

// Agregar animación de confetti
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(calc(100vh + 100px)) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Efectos de sonido (opcional - usando Web Audio API)
function playSuccessSound() {
    if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
        const audioContext = new (AudioContext || webkitAudioContext)();
        
        // Crear un tono de éxito
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // Do
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // Mi
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // Sol
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }
}

// Verificar fecha especial al cargar
checkSpecialDate();

// Exportar funciones para uso en otros archivos
window.showMainContentWithAnimation = showMainContentWithAnimation;
window.playSuccessSound = playSuccessSound;