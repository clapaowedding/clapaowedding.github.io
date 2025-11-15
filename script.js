// Enhanced animations and interactivity for Clara & Paolo's wedding page

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations and effects
    initParticleEffects();
    initScrollAnimations();
    initTypewriterEffect();
    initMagicalCursor();
    initFloatingElements();
    
    // Add smooth scrolling
    addSmoothScrolling();
    
    // Add parallax effects
    initParallaxEffects();
    
    // Add hover effects to the Google Form link
    initFormLinkEffects();
});

// Enhanced effects for the Google Form link
function initFormLinkEffects() {
    const formLink = document.querySelector('.rsvp-btn.attending');
    if (formLink) {
        formLink.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(34, 139, 34, 0.2)';
            this.style.borderColor = '#32cd32';
            this.style.color = '#32cd32';
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 10px 20px rgba(50, 205, 50, 0.3)';
        });
        
        formLink.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
            this.style.borderColor = '#ffd700';
            this.style.color = '#ffd700';
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        formLink.addEventListener('click', function() {
            showMagicalMessage('Grazie per aver aperto il modulo! ✨ Compila tutto con cura per aiutarci a organizzare al meglio questo giorno speciale.');
        });
    }
}

// Magical message display
function showMagicalMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'magical-message';
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: #ffd700;
        padding: 2rem;
        border-radius: 15px;
        border: 2px solid #ffd700;
        max-width: 500px;
        text-align: center;
        z-index: 1000;
        font-family: 'Almendra', 'Cormorant Garamond', serif;
        font-size: 1.2rem;
        box-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
        animation: fadeInScale 0.5s ease-out;
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOutScale 0.5s ease-in forwards';
        setTimeout(() => messageDiv.remove(), 500);
    }, 4000);
}

// Particle effects for magical atmosphere
function initParticleEffects() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    document.body.appendChild(particleContainer);
    
    // Create floating magical particles
    for (let i = 0; i < 20; i++) {
        createMagicalParticle(particleContainer);
    }
}

function createMagicalParticle(container) {
    const particle = document.createElement('div');
    const symbols = ['✦', '◆', '✧', '⟡', '※', '❋'];
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    
    particle.textContent = symbol;
    particle.style.cssText = `
        position: absolute;
        color: rgba(255, 215, 0, ${Math.random() * 0.5 + 0.3});
        font-size: ${Math.random() * 10 + 10}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: floatParticle ${Math.random() * 10 + 15}s infinite linear;
        animation-delay: ${Math.random() * 5}s;
    `;
    
    container.appendChild(particle);
    
    // Remove and recreate particle after animation
    setTimeout(() => {
        particle.remove();
        createMagicalParticle(container);
    }, (Math.random() * 10 + 15) * 1000);
}

// Scroll-triggered animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.date-card, .detail-card, .story-content, .rsvp-card');
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Typewriter effect for the invitation text
function initTypewriterEffect() {
    const invitationText = document.querySelector('.invitation-text');
    if (!invitationText) return;
    
    const originalText = invitationText.textContent;
    invitationText.textContent = '';
    
    setTimeout(() => {
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                invitationText.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 25);
            } else {
                invitationText.style.borderRight = 'none';
            }
        };
        
        invitationText.style.borderRight = '2px solid #ffd700';
        invitationText.style.animation = 'blink 1s infinite';
        typeWriter();
    }, 2000);
}

// Magical cursor effect
function initMagicalCursor() {
    let mouseX = 0, mouseY = 0;
    let trailElements = [];
    
    // Create trail elements
    for (let i = 0; i < 8; i++) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, #ffd700, transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: ${1 - i * 0.15};
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(trail);
        trailElements.push(trail);
    }
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        trailElements.forEach((trail, index) => {
            setTimeout(() => {
                trail.style.left = mouseX + 'px';
                trail.style.top = mouseY + 'px';
            }, index * 50);
        });
    });
}

// Floating elements animation
function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.elvish-ornament, .celtic-knot, .tree-symbol');
    
    floatingElements.forEach(element => {
        const randomDelay = Math.random() * 2;
        const randomDuration = 3 + Math.random() * 2;
        
        element.style.animation = `float ${randomDuration}s ease-in-out infinite ${randomDelay}s`;
    });
}

// Smooth scrolling for anchor links
function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Parallax effects
function initParallaxEffects() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.forest-overlay, .stars, .twinkling');
        
        parallaxElements.forEach(element => {
            const speed = element.classList.contains('forest-overlay') ? 0.5 : 0.2;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes fadeOutScale {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
    
    @keyframes floatParticle {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes blink {
        0%, 50% { border-color: #ffd700; }
        51%, 100% { border-color: transparent; }
    }
    
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s ease-out;
    }
    
    .animate-on-scroll.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .detail-card.animate-on-scroll {
        transform: translateY(50px) scale(0.9);
    }
    
    .detail-card.animate-on-scroll.animate-in {
        transform: translateY(0) scale(1);
    }
    
    .story-content.animate-on-scroll {
        transform: translateX(-50px);
    }
    
    .story-content.animate-on-scroll.animate-in {
        transform: translateX(0);
    }
`;
document.head.appendChild(style);

// Add ambient sounds on user interaction (optional)
function playAmbientSound() {
    // This would require actual audio files
    // For now, we'll add a visual feedback instead
    document.body.style.filter = 'brightness(1.1)';
    setTimeout(() => {
        document.body.style.filter = 'brightness(1)';
    }, 200);
}

// Add click effect to interactive elements
document.addEventListener('click', (e) => {
    if (e.target.matches('button, .detail-card, .date-card')) {
        playAmbientSound();
    }
});

// Easter egg: Konami code for special effect
let konamiCode = [];
const targetSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    if (konamiCode.length > targetSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.length === targetSequence.length &&
        konamiCode.every((code, index) => code === targetSequence[index])) {
        triggerMagicalEffect();
        konamiCode = [];
    }
});

function triggerMagicalEffect() {
    // Create a burst of magical particles
    const burst = document.createElement('div');
    burst.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 1px;
        height: 1px;
        z-index: 9999;
        pointer-events: none;
    `;
    document.body.appendChild(burst);
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.textContent = '✨';
        particle.style.cssText = `
            position: absolute;
            color: #ffd700;
            font-size: 20px;
            animation: magicalBurst 2s ease-out forwards;
            animation-delay: ${Math.random() * 0.5}s;
            transform: rotate(${Math.random() * 360}deg);
        `;
        burst.appendChild(particle);
    }
    
    setTimeout(() => burst.remove(), 3000);
    showMagicalMessage('L\'antica magia riconosce il vostro potere! ✨🌟✨');
}

// Add the magical burst animation
const magicalBurstStyle = document.createElement('style');
magicalBurstStyle.textContent = `
    @keyframes magicalBurst {
        0% {
            transform: translate(0, 0) scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) scale(1) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(magicalBurstStyle);