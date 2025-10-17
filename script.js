// Datos de recomendaciones
const recommendations = {
    playa: {
        title: "Destinos de Playa Paradisíacos",
        description: "Descubre las playas más hermosas del mundo con aguas cristalinas, arenas doradas y paisajes únicos. Desde el Caribe hasta el Pacífico, cada playa tiene su propio encanto especial.",
        images: [
            {
                url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
                alt: "Playa tropical con aguas cristalinas"
            },
            {
                url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop",
                alt: "Atardecer romántico en la playa"
            }
        ],
        destinations: [
            "Maldivas - Aguas turquesas y bungalows sobre el agua",
            "Bora Bora - Montañas volcánicas y lagunas azules",
            "Seychelles - Playas de granito rosa únicas en el mundo",
            "Hawaii - Volcanes, cascadas y playas de arena negra",
            "Caribe - Islas paradisíacas con cultura vibrante"
        ]
    },
    templo: {
        title: "Templos y Sitios Culturales",
        description: "Sumérgete en la rica historia y espiritualidad de templos ancestrales alrededor del mundo. Cada templo cuenta una historia única de fe, arte y arquitectura milenaria.",
        images: [
            {
                url: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
                alt: "Templo de Angkor Wat al amanecer"
            },
            {
                url: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop",
                alt: "Templos de Bagan en Myanmar"
            }
        ],
        destinations: [
            "Angkor Wat, Camboya - El templo hinduista más grande del mundo",
            "Bagan, Myanmar - Miles de templos budistas en la llanura",
            "Machu Picchu, Perú - Ciudadela inca en las nubes",
            "Taj Mahal, India - Mausoleo de mármol blanco",
            "Partenón, Grecia - Templo griego clásico en la Acrópolis"
        ]
    },
    pais: {
        title: "Destinos por País",
        description: "Explora la diversidad cultural y geográfica de diferentes países. Cada nación ofrece experiencias únicas, desde tradiciones milenarias hasta paisajes naturales espectaculares.",
        images: [
            {
                url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
                alt: "Monte Fuji en Japón"
            },
            {
                url: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=600&h=400&fit=crop",
                alt: "Coliseo Romano en Italia"
            }
        ],
        destinations: [
            "Japón - Tradición y modernidad, templos y tecnología",
            "Italia - Arte, historia y gastronomía mediterránea",
            "España - Flamenco, arquitectura gótica y playas",
            "Francia - Romance, moda y la Torre Eiffel",
            "Tailandia - Templos dorados y playas tropicales"
        ]
    }
};

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeContactForm();
    initializeMobileMenu();
});

// Navegación entre páginas
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover clase active de todos los enlaces
            navLinks.forEach(l => l.classList.remove('active'));
            // Agregar clase active al enlace clickeado
            this.classList.add('active');
            
            // Ocultar todas las páginas
            pages.forEach(page => page.classList.remove('active'));
            
            // Mostrar la página correspondiente
            const targetPage = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetPage);
            if (targetElement) {
                targetElement.classList.add('active');
            }
            
            // Cerrar menú móvil si está abierto
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.remove('active');
        });
    });
}

// Menú móvil
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// Formulario de contacto
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener datos del formulario
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Validar datos
        if (!name || !email || !subject || !message) {
            alert('Por favor, completa todos los campos del formulario.');
            return;
        }
        
        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }
        
        // Simular envío del formulario
        alert(`¡Gracias ${name}! Tu mensaje ha sido enviado correctamente. Te responderemos pronto a ${email}.`);
        
        // Limpiar formulario
        this.reset();
    });
}

// Mostrar recomendación detallada
function showRecommendation(type) {
    const recommendation = recommendations[type];
    if (!recommendation) return;
    
    const modal = document.getElementById('recommendationModal');
    const modalContent = document.getElementById('modalContent');
    
    // Crear contenido del modal
    modalContent.innerHTML = `
        <h2>${recommendation.title}</h2>
        <p>${recommendation.description}</p>
        
        <div class="modal-images">
            ${recommendation.images.map(img => 
                `<img src="${img.url}" alt="${img.alt}" class="modal-image">`
            ).join('')}
        </div>
        
        <h3>Destinos destacados:</h3>
        <ul>
            ${recommendation.destinations.map(dest => `<li>${dest}</li>`).join('')}
        </ul>
        
        <div style="margin-top: 2rem; text-align: center;">
            <button class="cta-button" onclick="closeModal()">Cerrar</button>
        </div>
    `;
    
    // Mostrar modal
    modal.style.display = 'block';
    
    // Cerrar modal al hacer clic fuera de él
    window.onclick = function(event) {
        if (event.target === modal) {
            closeModal();
        }
    }
}

// Cerrar modal
function closeModal() {
    const modal = document.getElementById('recommendationModal');
    modal.style.display = 'none';
}

// Scroll suave a las recomendaciones
function scrollToRecommendations() {
    const recommendationsSection = document.querySelector('.recommendations-section');
    recommendationsSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Efectos de scroll para la barra de navegación
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        navbar.style.backdropFilter = 'none';
    }
});

// Animaciones al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.recommendation-card, .about-text, .contact-form');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Función para mostrar notificaciones
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// CSS para animación de notificación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
