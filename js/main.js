// Inicializar AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Cambiar estilo del navbar al hacer scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(135deg, #0a1f3b, #0f2a4a)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #0a1f3b, #0a2b4a)';
        navbar.style.padding = '1rem 0';
    }
});

// Smooth scroll para enlaces internos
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

// Animación para números en contadores
function animateNumbers() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const current = parseInt(counter.innerText);
        const increment = target / 50;
        
        if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(animateNumbers, 20);
        } else {
            counter.innerText = target;
        }
    });
}

// Activar contadores cuando sean visibles
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.counter').forEach(counter => {
    observer.observe(counter);
});

// Tooltips de Bootstrap
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

// Popovers de Bootstrap
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));

// Validación de formulario de contacto (si existe)
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Aquí puedes agregar la lógica para enviar el formulario
        // Por ejemplo, usando fetch a un backend
        
        // Mostrar mensaje de éxito
        alert('¡Mensaje enviado con éxito! Nos contactaremos a la brevedad.');
        this.reset();
    });
}

// Cargar transmisión en vivo si existe el contenedor
const vivoContainer = document.querySelector('#vivo-container');
if (vivoContainer) {
    // Aquí puedes cargar dinámicamente el video en vivo
    // Por ejemplo, desde YouTube o Facebook
    const videoId = 'XXXXXXXXXXX'; // Reemplazar con el ID del video
    vivoContainer.innerHTML = `
        <div class="ratio ratio-16x9">
            <iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1" 
                    title="YouTube video" 
                    allowfullscreen>
            </iframe>
        </div>
    `;
}

// Galería de imágenes - Lightbox effect
const galeriaItems = document.querySelectorAll('.galeria-item');
galeriaItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img').src;
        const title = this.querySelector('h5')?.innerText || 'Imagen';
        const description = this.querySelector('p')?.innerText || '';
        
        // Crear modal para la imagen
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        `;
        
        modal.innerHTML = `
            <div style="position: relative; max-width: 90%; max-height: 90%;">
                <img src="${img}" alt="${title}" style="width: 100%; height: auto; border-radius: 10px;">
                <div style="position: absolute; bottom: -40px; left: 0; color: white; text-align: center; width: 100%;">
                    <h5 style="color: #6ab0e6;">${title}</h5>
                    <p style="color: white;">${description}</p>
                </div>
                <button style="position: absolute; top: 20px; right: 20px; background: none; border: none; color: white; font-size: 30px; cursor: pointer;">&times;</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Cerrar modal al hacer click
        modal.addEventListener('click', function() {
            document.body.removeChild(modal);
        });
    });
});

// Detectar si hay transmisión en vivo
function checkLiveStream() {
    const liveIndicator = document.querySelector('.vivo-indicator');
    if (liveIndicator) {
        // Aquí puedes hacer una petición AJAX para verificar si hay transmisión
        // Simulación: 50% de probabilidad de que haya transmisión
        const hasLive = Math.random() > 0.5;
        
        if (hasLive) {
            liveIndicator.style.display = 'inline-block';
        } else {
            liveIndicator.style.display = 'none';
        }
    }
}

// Verificar cada 30 segundos
setInterval(checkLiveStream, 30000);
checkLiveStream();

// Cargar más noticias (simulación)
const loadMoreBtn = document.querySelector('#loadMoreNews');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
        // Simular carga de más noticias
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';
        
        setTimeout(() => {
            // Aquí iría la lógica para cargar más noticias
            this.innerHTML = 'Ver más noticias <i class="fas fa-arrow-right ms-2"></i>';
            alert('Funcionalidad de carga en desarrollo');
        }, 1500);
    });
}