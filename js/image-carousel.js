// Carrusel de imágenes con efectos especiales
document.addEventListener('DOMContentLoaded', function() {
    initializeImageCarousel();
});

function initializeImageCarousel() {
    const carousel = document.getElementById('memoryCarousel');
    if (!carousel) return;
    
    const carouselItems = carousel.querySelectorAll('.carousel-item');
    const indicators = createCustomIndicators(carousel, carouselItems.length);
    
    let currentSlide = 0;
    let autoSlideInterval;
    let isAutoSliding = true;
    
    // Configurar auto-slide
    startAutoSlide();
    
    // Pausar auto-slide al hover
    carousel.addEventListener('mouseenter', () => {
        if (isAutoSliding) {
            clearInterval(autoSlideInterval);
        }
    });
    
    carousel.addEventListener('mouseleave', () => {
        if (isAutoSliding) {
            startAutoSlide();
        }
    });
    
    // Eventos de los controles
    const prevBtn = carousel.querySelector('.carousel-control-prev');
    const nextBtn = carousel.querySelector('.carousel-control-next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            previousSlide();
            resetAutoSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
    }
    
    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
        if (carousel.closest('.main-content').style.display !== 'none') {
            if (e.key === 'ArrowLeft') {
                previousSlide();
                resetAutoSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                resetAutoSlide();
            } else if (e.key === ' ') {
                e.preventDefault();
                toggleAutoSlide();
            }
        }
    });
    
    // Touch/swipe support para móviles
    let startX = 0;
    let endX = 0;
    
    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    carousel.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                previousSlide();
            }
            resetAutoSlide();
        }
    }
    
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            nextSlide();
        }, 5000);
    }
    
    function resetAutoSlide() {
        if (isAutoSliding) {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }
    }
    
    function toggleAutoSlide() {
        isAutoSliding = !isAutoSliding;
        if (isAutoSliding) {
            startAutoSlide();
        } else {
            clearInterval(autoSlideInterval);
        }
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % carouselItems.length;
        updateCarousel();
    }
    
    function previousSlide() {
        currentSlide = currentSlide === 0 ? carouselItems.length - 1 : currentSlide - 1;
        updateCarousel();
    }
    
    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }
    
    function updateCarousel() {
        // Actualizar slides
        carouselItems.forEach((item, index) => {
            item.classList.remove('active');
            if (index === currentSlide) {
                item.classList.add('active');
                // Crear efecto especial al activar slide
                createSlideActivationEffect(item);
            }
        });
        
        // Actualizar indicadores
        updateIndicators();
        
        // Efecto de paralaje en la imagen activa
        const activeSlide = carouselItems[currentSlide];
        const activeImage = activeSlide.querySelector('.memory-image');
        if (activeImage) {
            activeImage.style.transform = 'scale(1.05)';
        }
    }
    
    function createCustomIndicators(carousel, slideCount) {
        let indicatorsContainer = carousel.querySelector('.carousel-indicators');
        
        if (!indicatorsContainer) {
            indicatorsContainer = document.createElement('div');
            indicatorsContainer.className = 'carousel-indicators';
            carousel.appendChild(indicatorsContainer);
        }
        
        // Limpiar indicadores existentes
        indicatorsContainer.innerHTML = '';
        
        const indicators = [];
        
        for (let i = 0; i < slideCount; i++) {
            const indicator = document.createElement('button');
            indicator.type = 'button';
            indicator.setAttribute('data-bs-target', '#memoryCarousel');
            indicator.setAttribute('data-bs-slide-to', i);
            
            if (i === 0) {
                indicator.classList.add('active');
            }
            
            indicator.addEventListener('click', () => {
                goToSlide(i);
                resetAutoSlide();
            });
            
            indicators.push(indicator);
            indicatorsContainer.appendChild(indicator);
        }
        
        return indicators;
    }
    
    function updateIndicators() {
        const indicators = carousel.querySelectorAll('.carousel-indicators button');
        indicators.forEach((indicator, index) => {
            indicator.classList.remove('active');
            if (index === currentSlide) {
                indicator.classList.add('active');
            }
        });
    }
    
    function createSlideActivationEffect(slideElement) {
        // Crear efecto de partículas cuando se activa un slide
        const rect = slideElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Crear corazones flotantes desde el centro
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                const hearts = ['💕', '💖', '💗', '💘', '💝'];
                heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.position = 'fixed';
                heart.style.left = centerX + 'px';
                heart.style.top = centerY + 'px';
                heart.style.fontSize = '16px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '9999';
                heart.style.transform = 'translate(-50%, -50%)';
                
                const angle = (i / 12) * Math.PI * 2;
                const distance = 80 + Math.random() * 40;
                const endX = centerX + Math.cos(angle) * distance;
                const endY = centerY + Math.sin(angle) * distance;
                
                heart.style.animation = `slideParticle 1.5s ease-out forwards`;
                heart.style.setProperty('--end-x', endX + 'px');
                heart.style.setProperty('--end-y', endY + 'px');
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 1500);
            }, i * 50);
        }
    }
    
    // Efectos especiales para cada tipo de slide
    function addSlideSpecificEffects() {
        carouselItems.forEach((item, index) => {
            const memoryImage = item.querySelector('.memory-image');
            
            // Agregar efectos específicos basados en la clase
            if (memoryImage.classList.contains('sunset-couple')) {
                addSunsetEffect(item);
            } else if (memoryImage.classList.contains('hands-together')) {
                addHandsEffect(item);
            } else if (memoryImage.classList.contains('love-moment')) {
                addLoveEffect(item);
            }
        });
    }
    
    function addSunsetEffect(slideElement) {
        const overlay = document.createElement('div');
        overlay.className = 'sunset-overlay';
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(45deg, rgba(255, 107, 107, 0.2), rgba(254, 202, 87, 0.2));
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.5s ease;
        `;
        
        slideElement.appendChild(overlay);
        
        slideElement.addEventListener('mouseenter', () => {
            overlay.style.opacity = '1';
        });
        
        slideElement.addEventListener('mouseleave', () => {
            overlay.style.opacity = '0';
        });
    }
    
    function addHandsEffect(slideElement) {
        // Efecto de ondas concéntricas
        slideElement.addEventListener('click', () => {
            createRippleEffect(slideElement);
        });
    }
    
    function addLoveEffect(slideElement) {
        // Corazones flotantes constantes
        setInterval(() => {
            if (slideElement.classList.contains('active')) {
                createFloatingHeart(slideElement);
            }
        }, 2000);
    }
    
    function createRippleEffect(element) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.transform = 'translate(-50%, -50%) scale(0)';
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    function createFloatingHeart(slideElement) {
        const heart = document.createElement('div');
        heart.innerHTML = '💗';
        heart.style.cssText = `
            position: absolute;
            font-size: 14px;
            pointer-events: none;
            animation: floatUp 3s ease-out forwards;
            left: ${Math.random() * 80 + 10}%;
            bottom: 20px;
        `;
        
        slideElement.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 3000);
    }
    
    // Inicializar efectos especiales
    addSlideSpecificEffects();
}

// Estilos de animación para el carrusel
const carouselAnimationStyles = document.createElement('style');
carouselAnimationStyles.textContent = `
    @keyframes slideParticle {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--end-x) - 50vw), calc(-50% + var(--end-y) - 50vh)) scale(0.3);
        }
    }
    
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
        }
    }
    
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px);
        }
    }
`;
document.head.appendChild(carouselAnimationStyles);