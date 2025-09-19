// Sistema de carta de amor interactiva
document.addEventListener('DOMContentLoaded', function() {
    initializeLoveLetter();
});

function initializeLoveLetter() {
    const envelope = document.getElementById('envelope');
    const letterPaper = document.getElementById('letterPaper');
    const closeLetter = document.getElementById('closeLetter');
    
    if (!envelope || !letterPaper || !closeLetter) return;
    
    let isLetterOpen = false;
    
    // Evento para abrir la carta
    envelope.addEventListener('click', openLetter);
    
    // Evento para cerrar la carta
    closeLetter.addEventListener('click', closeLetter);
    
    // Cerrar carta con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isLetterOpen) {
            closeLetterFunction();
        }
    });
    
    // Cerrar carta haciendo click fuera de ella
    letterPaper.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    document.addEventListener('click', (e) => {
        if (isLetterOpen && !letterPaper.contains(e.target) && !envelope.contains(e.target)) {
            closeLetterFunction();
        }
    });
    
    function openLetter() {
        if (isLetterOpen) return;
        
        isLetterOpen = true;
        
        // Animación del sobre abriéndose
        envelope.classList.add('opening');
        
        // Efectos visuales al abrir
        createEnvelopeOpenEffect();
        
        // Mostrar la carta después de un breve delay
        setTimeout(() => {
            letterPaper.style.display = 'block';
            letterPaper.classList.add('show', 'animating');
            
            // Crear efecto de escritura
            setTimeout(() => {
                typeWriterEffect();
            }, 500);
            
            // Remover clase de animación después de completarla
            setTimeout(() => {
                letterPaper.classList.remove('animating');
            }, 800);
            
        }, 400);
        
        // Efectos de partículas alrededor de la carta
        setTimeout(() => {
            createLetterParticles();
        }, 1000);
    }
    
    function closeLetterFunction() {
        if (!isLetterOpen) return;
        
        isLetterOpen = false;
        
        // Animación de cierre
        letterPaper.classList.remove('show');
        letterPaper.classList.add('closing');
        
        setTimeout(() => {
            letterPaper.style.display = 'none';
            letterPaper.classList.remove('closing');
            envelope.classList.remove('opening');
            
            // Resetear el efecto de escritura
            resetTypeWriterEffect();
        }, 500);
        
        // Efecto de corazones al cerrar
        createCloseEffect();
    }
    
    function createEnvelopeOpenEffect() {
        // Crear corazones saliendo del sobre
        const rect = envelope.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                const heartTypes = ['💕', '💖', '💗', '💘', '💝', '💌'];
                heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];
                heart.style.position = 'fixed';
                heart.style.left = centerX + 'px';
                heart.style.top = centerY + 'px';
                heart.style.fontSize = '18px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '10000';
                heart.style.transform = 'translate(-50%, -50%)';
                
                const angle = (i / 15) * Math.PI * 2;
                const distance = 60 + Math.random() * 40;
                const endX = centerX + Math.cos(angle) * distance;
                const endY = centerY + Math.sin(angle) * distance;
                
                heart.style.animation = `envelopeHearts 2s ease-out forwards`;
                heart.style.setProperty('--end-x', endX + 'px');
                heart.style.setProperty('--end-y', endY + 'px');
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 2000);
            }, i * 80);
        }
    }
    
    function typeWriterEffect() {
        const content = letterPaper.querySelector('.letter-content');
        const paragraphs = content.querySelectorAll('p');
        
        // Ocultar todo el contenido inicialmente
        paragraphs.forEach(p => {
            p.style.opacity = '0';
            p.style.transform = 'translateY(20px)';
        });
        
        // Mostrar párrafos uno por uno con efecto de escritura
        paragraphs.forEach((paragraph, index) => {
            setTimeout(() => {
                paragraph.style.transition = 'all 0.6s ease';
                paragraph.style.opacity = '1';
                paragraph.style.transform = 'translateY(0)';
                
                // Efecto de escritura letra por letra para el primer párrafo
                if (index === 0) {
                    typeText(paragraph);
                }
            }, index * 800);
        });
    }
    
    function typeText(element) {
        const originalText = element.textContent;
        element.textContent = '';
        element.style.opacity = '1';
        
        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < originalText.length) {
                element.textContent += originalText[charIndex];
                charIndex++;
                
                // Efecto de cursor parpadeante
                if (charIndex === originalText.length) {
                    clearInterval(typeInterval);
                }
            }
        }, 50);
    }
    
    function resetTypeWriterEffect() {
        const content = letterPaper.querySelector('.letter-content');
        const paragraphs = content.querySelectorAll('p');
        
        paragraphs.forEach(p => {
            p.style.opacity = '1';
            p.style.transform = 'translateY(0)';
            p.style.transition = '';
        });
    }
    
    function createLetterParticles() {
        const rect = letterPaper.getBoundingClientRect();
        
        // Crear partículas flotantes alrededor de la carta
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                const particles = ['✨', '💫', '🌟', '⭐', '💖'];
                particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
                particle.style.position = 'fixed';
                particle.style.left = rect.left + Math.random() * rect.width + 'px';
                particle.style.top = rect.top + rect.height + 20 + 'px';
                particle.style.fontSize = '14px';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '9998';
                particle.style.animation = `letterFloatUp ${2 + Math.random() * 2}s ease-out forwards`;
                
                document.body.appendChild(particle);
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 4000);
            }, i * 200);
        }
    }
    
    function createCloseEffect() {
        const rect = letterPaper.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Crear corazones que van hacia el sobre
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💕';
                heart.style.position = 'fixed';
                heart.style.left = centerX + (Math.random() - 0.5) * 100 + 'px';
                heart.style.top = centerY + (Math.random() - 0.5) * 100 + 'px';
                heart.style.fontSize = '16px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '10000';
                heart.style.animation = `heartToEnvelope 1.5s ease-in-out forwards`;
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 1500);
            }, i * 100);
        }
    }
    
    // Efectos especiales al pasar el mouse sobre la carta abierta
    letterPaper.addEventListener('mouseenter', () => {
        if (isLetterOpen) {
            createMouseEnterEffect();
        }
    });
    
    function createMouseEnterEffect() {
        // Crear pequeñas estrellitas que siguen el cursor dentro de la carta
        const rect = letterPaper.getBoundingClientRect();
        
        for (let i = 0; i < 5; i++) {
            const star = document.createElement('div');
            star.innerHTML = '✨';
            star.style.position = 'fixed';
            star.style.left = rect.left + Math.random() * rect.width + 'px';
            star.style.top = rect.top + Math.random() * rect.height + 'px';
            star.style.fontSize = '12px';
            star.style.pointerEvents = 'none';
            star.style.zIndex = '9999';
            star.style.animation = `twinkle 1s ease-out forwards`;
            
            document.body.appendChild(star);
            
            setTimeout(() => {
                if (star.parentNode) {
                    star.parentNode.removeChild(star);
                }
            }, 1000);
        }
    }
    
    // Agregar efecto de respiración al sobre cuando no está abierto
    setInterval(() => {
        if (!isLetterOpen) {
            envelope.style.animation = 'none';
            setTimeout(() => {
                envelope.style.animation = 'breathe 2s ease-in-out';
            }, 10);
        }
    }, 10000);
}

// Estilos de animación para la carta
const letterAnimationStyles = document.createElement('style');
letterAnimationStyles.textContent = `
    @keyframes envelopeHearts {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.5) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: translate(calc(-50% + var(--end-x) - 50vw), calc(-50% + var(--end-y) - 50vh)) scale(1.2) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--end-x) - 50vw), calc(-50% + var(--end-y) - 50vh)) scale(0.3) rotate(360deg);
        }
    }
    
    @keyframes letterFloatUp {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-80px) rotate(360deg);
        }
    }
    
    @keyframes heartToEnvelope {
        0% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.3) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0.5) rotate(360deg) translateY(-50px);
        }
    }
    
    @keyframes twinkle {
        0%, 100% {
            opacity: 0;
            transform: scale(0.5);
        }
        50% {
            opacity: 1;
            transform: scale(1.2);
        }
    }
    
    @keyframes breathe {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.02);
        }
    }
    
    .letter-paper.closing {
        animation: letterClose 0.5s ease-in-out forwards;
    }
    
    @keyframes letterClose {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1) rotateY(0deg);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8) rotateY(-90deg);
        }
    }
`;
document.head.appendChild(letterAnimationStyles);