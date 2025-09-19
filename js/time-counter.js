// Contador de tiempo juntos
document.addEventListener('DOMContentLoaded', function() {
    // Fecha de inicio de la relación (puedes cambiar esta fecha)
    const relationshipStart = new Date('2024-01-06T00:00:00'); // 6 de enero de 2024
    
    initializeTimeCounter(relationshipStart);
});

function initializeTimeCounter(startDate) {
    const timeElements = {
        years: document.getElementById('years'),
        months: document.getElementById('months'),
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };
    
    let previousTime = {};
    
    function updateTimeCounter() {
        const now = new Date();
        const timeDifference = calculateTimeDifference(startDate, now);
        
        // Actualizar cada elemento con animación si ha cambiado
        Object.keys(timeDifference).forEach(unit => {
            if (timeElements[unit] && timeDifference[unit] !== previousTime[unit]) {
                updateTimeElement(timeElements[unit], timeDifference[unit], previousTime[unit]);
                previousTime[unit] = timeDifference[unit];
            }
        });
    }
    
    function calculateTimeDifference(start, end) {
        const totalSeconds = Math.floor((end - start) / 1000);
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalDays = Math.floor(totalHours / 24);
        
        // Calcular años y meses más precisamente
        let years = end.getFullYear() - start.getFullYear();
        let months = end.getMonth() - start.getMonth();
        
        if (months < 0) {
            years--;
            months += 12;
        }
        
        // Ajustar días considerando el día del mes
        let days = end.getDate() - start.getDate();
        if (days < 0) {
            months--;
            if (months < 0) {
                years--;
                months += 12;
            }
            // Obtener el último día del mes anterior
            const lastMonth = new Date(end.getFullYear(), end.getMonth(), 0);
            days += lastMonth.getDate();
        }
        
        const hours = end.getHours();
        const minutes = end.getMinutes();
        const seconds = end.getSeconds();
        
        return {
            years: years,
            months: months,
            days: days,
            hours: hours,
            minutes: minutes,
            seconds: seconds
        };
    }
    
    function updateTimeElement(element, newValue, oldValue) {
        if (!element) return;
        
        // Añadir clase de actualización para animación
        element.classList.add('updating');
        
        // Crear efecto de transición numérica
        animateNumberChange(element, oldValue || 0, newValue, 500);
        
        // Remover clase después de la animación
        setTimeout(() => {
            element.classList.remove('updating');
        }, 500);
    }
    
    function animateNumberChange(element, from, to, duration) {
        const startTime = Date.now();
        const difference = to - from;
        
        function updateNumber() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Usar easing para suavizar la animación
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.round(from + (difference * easeOutQuart));
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = to;
                // Crear efecto especial cuando cambia un número importante
                if (difference !== 0) {
                    createNumberChangeEffect(element);
                }
            }
        }
        
        requestAnimationFrame(updateNumber);
    }
    
    function createNumberChangeEffect(element) {
        // Crear pequeñas estrellas alrededor del número que cambió
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 8; i++) {
            const star = document.createElement('div');
            star.innerHTML = '✨';
            star.style.position = 'fixed';
            star.style.left = centerX + 'px';
            star.style.top = centerY + 'px';
            star.style.fontSize = '12px';
            star.style.pointerEvents = 'none';
            star.style.zIndex = '9999';
            star.style.transform = 'translate(-50%, -50%)';
            
            const angle = (i / 8) * Math.PI * 2;
            const distance = 40;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;
            
            star.style.animation = `starBurst 0.8s ease-out forwards`;
            star.style.setProperty('--end-x', endX + 'px');
            star.style.setProperty('--end-y', endY + 'px');
            
            document.body.appendChild(star);
            
            setTimeout(() => {
                if (star.parentNode) {
                    star.parentNode.removeChild(star);
                }
            }, 800);
        }
    }
    
    // Efectos especiales para momentos importantes
    function checkSpecialMoments(timeDiff) {
        const totalDays = timeDiff.years * 365 + timeDiff.months * 30 + timeDiff.days;
        
        // Celebrar aniversarios mensuales
        if (timeDiff.days === 0 && timeDiff.hours === 0 && timeDiff.minutes === 0 && timeDiff.seconds <= 1) {
            if (timeDiff.months > 0 || timeDiff.years > 0) {
                createAnniversaryEffect();
            }
        }
        
        // Celebrar hitos especiales
        if (totalDays === 100 || totalDays === 365 || totalDays === 500 || totalDays === 1000) {
            createMilestoneEffect(totalDays);
        }
    }
    
    function createAnniversaryEffect() {
        // Crear lluvia de corazones dorados
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💛';
                heart.style.position = 'fixed';
                heart.style.left = Math.random() * window.innerWidth + 'px';
                heart.style.top = '-30px';
                heart.style.fontSize = '20px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '10000';
                heart.style.animation = 'goldHeartFall 4s linear forwards';
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 4000);
            }, i * 200);
        }
        
        // Mostrar mensaje especial
        showSpecialMessage('🎉 ¡Feliz Aniversario! 🎉');
    }
    
    function createMilestoneEffect(days) {
        const milestoneMessages = {
            100: '¡100 días juntos! 💯',
            365: '¡Un año completo! 🎂',
            500: '¡500 días de amor! 💕',
            1000: '¡1000 días increíbles! 🌟'
        };
        
        showSpecialMessage(milestoneMessages[days] || `¡${days} días juntos!`);
    }
    
    function showSpecialMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.innerHTML = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '50%';
        messageDiv.style.left = '50%';
        messageDiv.style.transform = 'translate(-50%, -50%)';
        messageDiv.style.fontSize = '2rem';
        messageDiv.style.fontWeight = 'bold';
        messageDiv.style.color = '#ffd700';
        messageDiv.style.textShadow = '2px 2px 4px rgba(0,0,0,0.5)';
        messageDiv.style.zIndex = '10001';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.animation = 'specialMessageAppear 3s ease-out forwards';
        messageDiv.style.pointerEvents = 'none';
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 3000);
    }
    
    // Inicializar el contador
    updateTimeCounter();
    
    // Actualizar cada segundo
    setInterval(updateTimeCounter, 1000);
    
    // Verificar momentos especiales cada minuto
    setInterval(() => {
        const now = new Date();
        const timeDiff = calculateTimeDifference(startDate, now);
        checkSpecialMoments(timeDiff);
    }, 60000);
}

// Agregar estilos de animación para el contador
const timeCounterStyles = document.createElement('style');
timeCounterStyles.textContent = `
    @keyframes starBurst {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--end-x) - 50vw), calc(-50% + var(--end-y) - 50vh)) scale(0.3);
        }
    }
    
    @keyframes goldHeartFall {
        0% {
            opacity: 1;
            transform: translateY(-30px) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(calc(100vh + 30px)) rotate(360deg);
        }
    }
    
    @keyframes specialMessageAppear {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.2);
        }
        80% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
`;
document.head.appendChild(timeCounterStyles);