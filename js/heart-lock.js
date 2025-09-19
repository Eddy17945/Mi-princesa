// Sistema de bloqueo con corazón pixelado
document.addEventListener('DOMContentLoaded', function() {
    initializeHeartLock();
});

function initializeHeartLock() {
    const correctDate = {
        day: 19,
        month: 9,
        year: 2004
    };
    
    // Referencias a los botones
    const dayButtons = [document.getElementById('day1'), document.getElementById('day2')];
    const monthButtons = [document.getElementById('month1'), document.getElementById('month2')];
    const yearButtons = [
        document.getElementById('year1'), 
        document.getElementById('year2'),
        document.getElementById('year3'),
        document.getElementById('year4')
    ];
    const unlockBtn = document.getElementById('unlockBtn');
    
    // Estado actual de los números
    let currentDate = {
        day: [0, 1],   // día por defecto: 01
        month: [0, 3], // mes por defecto: 03
        year: [2, 0, 0, 4]   // año por defecto: 2004 (4 dígitos)
    };
    
    // Configurar eventos de los botones de día
    dayButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            currentDate.day[index] = (currentDate.day[index] + 1) % 10;
            btn.textContent = currentDate.day[index];
            addClickEffect(btn);
        });
    });
    
    // Configurar eventos de los botones de mes
    monthButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            if (index === 0) {
                // Primer dígito del mes (0 o 1)
                currentDate.month[index] = currentDate.month[index] === 0 ? 1 : 0;
            } else {
                // Segundo dígito del mes
                if (currentDate.month[0] === 0) {
                    // Si el primer dígito es 0, el segundo puede ser 1-9
                    currentDate.month[index] = currentDate.month[index] === 9 ? 1 : currentDate.month[index] + 1;
                } else {
                    // Si el primer dígito es 1, el segundo puede ser 0-2
                    currentDate.month[index] = (currentDate.month[index] + 1) % 3;
                }
            }
            btn.textContent = currentDate.month[index];
            addClickEffect(btn);
        });
    });
    
    // Configurar eventos de los botones de año
    yearButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            currentDate.year[index] = (currentDate.year[index] + 1) % 10;
            btn.textContent = currentDate.year[index];
            addClickEffect(btn);
        });
    });
    
    // Evento del botón de desbloqueo
    unlockBtn.addEventListener('click', () => {
        checkDate();
    });
    
    // También permitir desbloqueo con Enter
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && document.getElementById('lockScreen').style.display !== 'none') {
            checkDate();
        }
    });
    
    function checkDate() {
        const enteredDay = currentDate.day[0] * 10 + currentDate.day[1];
        const enteredMonth = currentDate.month[0] * 10 + currentDate.month[1];
        const enteredYear = currentDate.year[0] * 1000 + currentDate.year[1] * 100 + 
                           currentDate.year[2] * 10 + currentDate.year[3];
        
        // Verificar si la fecha es correcta
        if (enteredDay === correctDate.day && 
            enteredMonth === correctDate.month && 
            enteredYear === correctDate.year) {
            
            unlockSuccess();
        } else {
            unlockError();
        }
    }
    
    function unlockSuccess() {
        // Efecto visual de éxito
        unlockBtn.classList.add('success');
        unlockBtn.textContent = '🎉 ¡CORRECTO!';
        
        // Hacer sonar efecto de éxito
        if (window.playSuccessSound) {
            window.playSuccessSound();
        }
        
        // Efecto de desbloqueo
        setTimeout(() => {
            const lockScreen = document.getElementById('lockScreen');
            lockScreen.style.animation = 'fadeOutUp 1s ease-in-out forwards';
            
            setTimeout(() => {
                lockScreen.style.display = 'none';
                if (window.showMainContentWithAnimation) {
                    window.showMainContentWithAnimation();
                } else {
                    document.getElementById('mainContent').style.display = 'block';
                }
                createSuccessEffects();
            }, 1000);
        }, 500);
    }
    
    function unlockError() {
        // Efecto visual de error
        const allButtons = [...dayButtons, ...monthButtons, ...yearButtons];
        allButtons.forEach(btn => {
            btn.classList.add('error');
            setTimeout(() => {
                btn.classList.remove('error');
            }, 500);
        });
        
        // Shake effect en el contenedor
        const heartLock = document.querySelector('.heart-lock-pixel');
        heartLock.style.animation = 'shake 0.5s ease-in-out';
        
        setTimeout(() => {
            heartLock.style.animation = '';
        }, 500);
        
        // Cambiar texto del botón temporalmente
        const originalText = unlockBtn.textContent;
        unlockBtn.textContent = '❌ ¡INTÉNTALO DE NUEVO!';
        unlockBtn.style.background = 'linear-gradient(145deg, #dc3545, #c82333)';
        
        setTimeout(() => {
            unlockBtn.textContent = originalText;
            unlockBtn.style.background = '';
        }, 2000);
    }
    
    function addClickEffect(button) {
        // Efecto de pulso al hacer click
        button.style.transform = 'scale(1.1)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
        
        // Crear pequeña explosión de corazones
        createMiniHeartExplosion(button);
    }
    
    function createMiniHeartExplosion(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💖';
                heart.style.position = 'fixed';
                heart.style.left = centerX + 'px';
                heart.style.top = centerY + 'px';
                heart.style.fontSize = '12px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '10001';
                heart.style.transform = 'translate(-50%, -50%)';
                
                const angle = (i / 5) * Math.PI * 2;
                const distance = 30;
                const endX = centerX + Math.cos(angle) * distance;
                const endY = centerY + Math.sin(angle) * distance;
                
                heart.style.animation = `miniExplosion 0.6s ease-out forwards`;
                heart.style.setProperty('--end-x', endX + 'px');
                heart.style.setProperty('--end-y', endY + 'px');
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 600);
            }, i * 50);
        }
    }
    
    function createSuccessEffects() {
        // Lluvia de corazones
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = ['💖', '💕', '💗', '💝', '💘'][Math.floor(Math.random() * 5)];
                heart.style.position = 'fixed';
                heart.style.left = Math.random() * window.innerWidth + 'px';
                heart.style.top = '-50px';
                heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '10000';
                heart.style.animation = `heartRain ${Math.random() * 2 + 3}s linear forwards`;
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 5000);
            }, i * 100);
        }
    }
}

// Agregar estilos de animación dinámicamente
const lockAnimationStyles = document.createElement('style');
lockAnimationStyles.textContent = `
    @keyframes fadeOutUp {
        0% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-100vh);
        }
    }
    
    @keyframes miniExplosion {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--end-x) - 50vw), calc(-50% + var(--end-y) - 50vh)) scale(0.3);
        }
    }
    
    @keyframes heartRain {
        0% {
            opacity: 1;
            transform: translateY(-50px) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(calc(100vh + 50px)) rotate(360deg);
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(lockAnimationStyles);