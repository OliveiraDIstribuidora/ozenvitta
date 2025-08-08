// Função para scroll suave até a oferta
function scrollToOffer() {
    document.getElementById('offer').scrollIntoView({
        behavior: 'smooth'
    });
}

// Função para toggle do FAQ
function toggleFaq(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('i');
    
    // Fechar todos os outros FAQs
    document.querySelectorAll('.faq-answer').forEach(item => {
        if (item !== answer) {
            item.classList.remove('active');
        }
    });
    
    document.querySelectorAll('.faq-question i').forEach(item => {
        if (item !== icon) {
            item.style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle do FAQ atual
    answer.classList.toggle('active');
    
    if (answer.classList.contains('active')) {
        icon.style.transform = 'rotate(180deg)';
    } else {
        icon.style.transform = 'rotate(0deg)';
    }
}

// Animações ao scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.problem-item, .step, .testimonial, .benefit-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Inicializar animações
document.addEventListener('DOMContentLoaded', function() {
    // Configurar elementos para animação
    const elements = document.querySelectorAll('.problem-item, .step, .testimonial, .benefit-item');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    // Executar animações no scroll
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Executar uma vez no carregamento
});

// Contador de tempo para criar urgência (opcional)
function startCountdown() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;
    
    let timeLeft = 24 * 60 * 60; // 24 horas em segundos
    
    function updateCountdown() {
        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const seconds = timeLeft % 60;
        
        countdownElement.innerHTML = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft > 0) {
            timeLeft--;
        } else {
            timeLeft = 24 * 60 * 60; // Reiniciar contador
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Efeito de hover nos botões CTA
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-primary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Tracking de eventos (para analytics)
function trackEvent(eventName, eventData = {}) {
    // Aqui você pode integrar com Google Analytics, Facebook Pixel, etc.
    console.log('Event tracked:', eventName, eventData);
    
    // Exemplo para Google Analytics (gtag)
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Exemplo para Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, eventData);
    }
}

// Rastrear cliques nos CTAs
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-primary');
    
    ctaButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            trackEvent('CTA_Click', {
                button_position: index + 1,
                button_text: this.textContent.trim()
            });
        });
    });
});

// Rastrear scroll depth
let maxScrollDepth = 0;

function trackScrollDepth() {
    const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
    
    if (scrollDepth > maxScrollDepth) {
        maxScrollDepth = scrollDepth;
        
        // Rastrear marcos importantes
        if (scrollDepth >= 25 && maxScrollDepth < 25) {
            trackEvent('Scroll_Depth', { depth: '25%' });
        } else if (scrollDepth >= 50 && maxScrollDepth < 50) {
            trackEvent('Scroll_Depth', { depth: '50%' });
        } else if (scrollDepth >= 75 && maxScrollDepth < 75) {
            trackEvent('Scroll_Depth', { depth: '75%' });
        } else if (scrollDepth >= 90 && maxScrollDepth < 90) {
            trackEvent('Scroll_Depth', { depth: '90%' });
        }
    }
}

window.addEventListener('scroll', trackScrollDepth);

// Detectar tempo na página
let timeOnPage = 0;
setInterval(() => {
    timeOnPage += 1;
    
    // Rastrear marcos de tempo
    if (timeOnPage === 30) {
        trackEvent('Time_On_Page', { seconds: 30 });
    } else if (timeOnPage === 60) {
        trackEvent('Time_On_Page', { seconds: 60 });
    } else if (timeOnPage === 120) {
        trackEvent('Time_On_Page', { seconds: 120 });
    }
}, 1000);

