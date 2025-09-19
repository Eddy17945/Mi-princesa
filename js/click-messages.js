// Mensajes flotantes al hacer click
document.addEventListener('DOMContentLoaded', function() {
    initializeClickMessages();
});

function initializeClickMessages() {
    const clickMessagesContainer = document.getElementById('clickMessages');
    if (!clickMessagesContainer) return;
    
    // Mensajes románticos en español
    const loveMessages = [
        '¡Te amo! 💕',
        '¡Eres perfecta! ✨',
        '¡Mi corazón! 💖',
        '¡Eres mi mundo! 🌍',
        '¡Feliz cumpleaños! 🎂',
        '¡Mi princesa! 👸',
        '¡Eres hermosa! 😍',
        '¡Mi amor eterno! 💗',
        '¡Eres increíble! 🌟',
        '¡Mi vida! 💝',
        '¡Eres especial! ⭐',
        '¡Mi sol! ☀️',
        '¡Mi estrella! ⭐',
        '¡Eres única! 💫',
        '¡Mi tesoro! 💎'
    ];
    
    const sweetMessages = [
        '¡Qué linda! 💗',
        '¡Me encantas! 😊',
        '¡Eres dulce! 🍯',
        '¡Sonríe siempre! 😄',
        '¡Eres mágica! ✨',
        '¡Mi alegría! 🌈',
        '¡Eres genial! 🎉',
        '¡Mi bendición! 🙏',
        '¡Qué bonita! 💐',
        '¡Mi cielo! ☁️',
        '¡Eres divina! 😇',
        '¡Mi amor! 💘'
    ];
    
    const cuteMessages = [
        '¡Aww! 🥰',
        '¡Qué tierna! 🐱',
        '¡Cosita bella! 🌸',
        '¡Mi bebé! 👶',
        '¡Adorable! 🦄',
        '¡Preciosa! 🌺',
        '¡Mi muñeca! 🎀',
        '¡Angelito! 👼',
        '¡Mi pequeña! 🐰',
        '¡Corazoncito! 💕'
    ];
    
    const heartMessages = [
        '💖', '💕', '💗', '💘', '💝',
        '❤️', '💓', '💞', '💟', '♥️'
    ];
    
    const sparkleMessages = [
        '✨', '🌟', '⭐', '💫', '🌠',
        '✨✨', '🌟✨', '⭐💫', '✨⭐'
    ];
    
    let clickCount = 0;
    let comboCount = 0;
    let lastClickTime = 0;
    
    // Agregar event listener a todo el documento
    document.addEventListener('click', handleClick);
    
    function handleClick(e) {
        // No mostrar mensajes si estamos en la pantalla de bloqueo
        if (document.getElementById('lockScreen').style.display !== 'none') {
            return;
        }
        
        // No mostrar mensajes en elementos interactivos específicos
        if (e.target.tagName === 'BUTTON' || 
            e.target.tagName === 'A' || 
            e.target.closest('button') || 
            e.target.closest('a') ||
            e.target.closest('.carousel-control-prev') ||
            e.target.closest('.carousel-control-next') ||
            e.target.closest('.carousel-indicators') ||
            e.target.closest('.close-letter')) {
            return;
        }
        
        const currentTime = Date.now();
        const timeDiff = currentTime - lastClickTime;
        
        // Detectar clicks rápidos para combo
        if (timeDiff < 1000) {
            comboCount++;
        } else {
            comboCount = 0;
        }
        
        lastClickTime = currentTime;
        clickCount++;
        
        // Crear mensaje basado en el contexto
        createClickMessage(e.clientX, e.clientY);
    }
    
    function createClickMessage(x, y) {
        const message = document.createElement('div');
        message.className = 'click-message';
        
        let messageText = '';
        let messageType = '';
        
        // Determinar tipo de mensaje basado en combo y ubicación
        if (comboCount >= 5) {
            messageText = getComboMessage();
            messageType = 'combo';
            message.classList.add('combo');
        } else if (clickCount % 10 === 0) {
            messageText = heartMessages[Math.floor(Math.random() * heartMessages.length)];
            messageType = 'heart';
            message.classList.add('heart', 'trail');
        } else if (Math.random() < 0.3) {
            messageText = sparkleMessages[Math.floor(Math.random() * sparkleMessages.length)];
            messageType = 'sparkle';
            message.classList.add('sparkle');
        } else {
            const messageCategory = Math.random();
            if (messageCategory < 0.4) {
                messageText = loveMessages[Math.floor(Math.random() * loveMessages.length)];
                messageType = 'love';
                message.classList.add('love');
            } else if (messageCategory < 0.7) {
                messageText = sweetMessages[Math.floor(Math.random() * sweetMessages.length)];
                messageType = 'sweet';
                message.classList.add('sweet');
            } else {
                messageText = cuteMessages[Math.floor(Math.random() * cuteMessages.length)];
                messageType = 'cute';
                message.classList.add('cute');
            }
        }
        
        // Añadir efectos especiales aleatorios
        const randomEffect = Math.random();
        if (randomEffect < 0.2 && messageType !== 'combo') {
            message.classList.add('bounce');
        } else if (randomEffect < 0.4 && messageType !== 'combo') {
            message.classList.add('pulse');
        }
        
        message.textContent = messageText;
        
        // Posicionar el mensaje
        message.style.left = x + 'px';
        message.style.top = y + 'px';
        
        // Añadir variación en la posición para evitar solapamiento
        const variation = 20;
        message.style.left = (x + (Math.random() - 0.5) * variation) + 'px';
        message.style.top = (y + (Math.random() - 0.5) * variation) + 'px';
        
        clickMessagesContainer.appendChild(message);
        
        // Remover el mensaje después de la animación
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, getAnimationDuration(messageType));
        
        // Efectos especiales adicionales
        if (messageType === 'combo') {
            createComboExplosion(x, y);
        } else if (messageType === 'heart') {
            createHeartTrail(x, y);
        }
    }
    
    function getComboMessage() {
        const comboMessages = [
            '¡COMBO x5! 🔥',
            '¡INCREÍBLE! ⚡',
            '¡WOW! 🎆',
            '¡FANTÁSTICO! 🌟',
            '¡ESPECTACULAR! 💥',
            '¡SÚPER COMBO! 🚀',
            '¡AMAZING! 🎊'
        ];
        return comboMessages[Math.floor(Math.random() * comboMessages.length)];
    }
    
    function getAnimationDuration(messageType) {
        switch (messageType) {
            case 'combo': return 2500;
            case 'heart': return 2500;
            case 'sparkle': return 3000;
            case 'bounce': return 2000;
            case 'pulse': return 2000;
            default: return 2000;
        }
    }
    
    function createComboExplosion(x, y) {
        // Crear explosión de partículas para combo
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                const particles = ['🎉', '🎊', '⭐', '🌟', '💥', '🔥', '⚡'];
                particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
                particle.className = 'click-message';
                particle.style.position = 'fixed';
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.fontSize = '20px';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '10000';
                
                const angle = (i / 20) * Math.PI * 2;
                const distance = 50 + Math.random() * 50;
                const endX = x + Math.cos(angle) * distance;
                const endY = y + Math.sin(angle) * distance;
                
                particle.style.animation = `comboExplosion 1.5s ease-out forwards`;
                particle.style.setProperty('--end-x', endX + 'px');
                particle.style.setProperty('--end-y', endY + 'px');
                
                clickMessagesContainer.appendChild(particle);
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1500);
            }, i * 50);
        }
    }
    
    function createHeartTrail(x, y) {
        // Crear rastro de corazones
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💕';
                heart.className = 'click-message';
                heart.style.position = 'fixed';
                heart.style.left = x + 'px';
                heart.style.top = y + 'px';
                heart.style.fontSize = '14px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '9999';
                
                const offsetX = (Math.random() - 0.5) * 60;
                const offsetY = (Math.random() - 0.5) * 60;
                
                heart.style.animation = `heartTrail 2s ease-out forwards`;
                heart.style.setProperty('--offset-x', offsetX + 'px');
                heart.style.setProperty('--offset-y', offsetY + 'px');
                
                clickMessagesContainer.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 2000);
            }, i * 150);
        }
    }
    
    // Efectos especiales en fechas importantes
    function checkSpecialDateMessages() {
        const today = new Date();
        const day = today.getDate();
        const month = today.getMonth() + 1;
        
        if (day === 19 && month === 9) {
            // Cumpleaños - más mensajes de cumpleaños
            loveMessages.push(
                '¡Feliz cumpleaños mi amor! 🎂🎉',
                '¡Que cumplas muchos más! 🎈',
                '¡Eres la mejor! 🎁',
                '¡Tu día especial! 🌟'
            );
        }
        
        if (day === 14 && month === 2) {
            // San Valentín - más mensajes románticos
            loveMessages.push(
                '¡Feliz San Valentín! 💘',
                '¡Eres mi valentina! 💕',
                '¡Te amo más cada día! 💖'
            );
        }
    }
    
    // Crear efecto de lluvia de corazones ocasional
    function randomHeartRain() {
        if (Math.random() < 0.1 && document.getElementById('lockScreen').style.display === 'none') {
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    const heart = document.createElement('div');
                    heart.innerHTML = heartMessages[Math.floor(Math.random() * heartMessages.length)];
                    heart.className = 'click-message heart';
                    heart.style.position = 'fixed';
                    heart.style.left = Math.random() * window.innerWidth + 'px';
                    heart.style.top = '-30px';
                    heart.style.fontSize = '16px';
                    heart.style.pointerEvents = 'none';
                    heart.style.zIndex = '9998';
                    heart.style.animation = `rainFall ${3 + Math.random() * 2}s linear forwards`;
                    
                    clickMessagesContainer.appendChild(heart);
                    
                    setTimeout(() => {
                        if (heart.parentNode) {
                            heart.parentNode.removeChild(heart);
                        }
                    }, 5000);
                }, i * 200);
            }
        }
    }
    
    // Verificar fecha especial y configurar lluvia aleatoria
    checkSpecialDateMessages();
    setInterval(randomHeartRain, 30000); // Cada 30 segundos
}

// Estilos adicionales para los mensajes
const clickMessageStyles = document.createElement('style');
clickMessageStyles.textContent = `
    @keyframes comboExplosion {
        0% {
            opacity: 1;
            transform: scale(0.5) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.3) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: translate(calc(var(--end-x) - 50vw), calc(var(--end-y) - 50vh)) scale(0.3) rotate(360deg);
        }
    }
    
    @keyframes heartTrail {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(var(--offset-x), var(--offset-y)) scale(0.5) rotate(360deg);
        }
    }
    
    @keyframes rainFall {
        0% {
            opacity: 1;
            transform: translateY(-30px) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(calc(100vh + 30px)) rotate(360deg);
        }
    }
`;
document.head.appendChild(clickMessageStyles);