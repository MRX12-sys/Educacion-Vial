/**
 * Script actualizado para cambiar imagen Y texto del Hero
 */
const CONFIG_IMAGENES = {
    'inicio': 'IMG/INICIO.png',
    'preventivas.html': 'IMG/MEDIDAS IMG.png',
    'reglamento.html': 'IMG/reglamento.png',
    'senaletica.html': 'IMG/señaleticas.png',
    'zonas-riesgo.html': 'IMG/ZONASRIESGO.png',
    'contacto.html': 'IMG/CONTACTO.png'
};

// --- NUEVO: Configuración de frases ---
const CONFIG_TEXTOS = {
    'inicio': '¡Bienvenido a tu Espacio de Formación Vial!',
    'preventivas.html': 'Medidas Preventivas para tu Seguridad',
    'reglamento.html': 'Conoce el Reglamento de Tránsito',
    'senaletica.html': 'Guía de Señalética',
    'zonas-riesgo.html': 'Zonas de Alto Riesgo en la Huasteca',
    'contacto.html': 'Estamos para Ayudarte, Contáctanos'
};

// Función que cambia el fondo y el texto
function actualizarHero(url) {
    const hero = document.querySelector('.hero');
    const heroTitle = document.querySelector('.hero-content h1'); // Seleccionamos el H1
    
    if (!hero) return;

    // 1. Cambiar Imagen
    const nuevaImagen = CONFIG_IMAGENES[url] || CONFIG_IMAGENES['inicio'];
    hero.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${nuevaImagen}')`;

    // 2. Cambiar Texto (H1)
    if (heroTitle) {
        heroTitle.innerText = CONFIG_TEXTOS[url] || CONFIG_TEXTOS['inicio'];
    }
}

// --- INTERCEPTOR ---
const originalCargarContenido = window.cargarContenido;

window.cargarContenido = function(url) {
    if (typeof originalCargarContenido === 'function') {
        originalCargarContenido(url);
    }
    actualizarHero(url); // Ahora llama a la función que cambia ambos
};

// Verificar al cargar la página
window.addEventListener('load', () => {
    const seccionActiva = localStorage.getItem('seccionGuardada');
    if (seccionActiva) {
        actualizarHero(seccionActiva);
    }
});

// Función para el botón de Inicio (si no la tienes definida)
window.irAInicio = function() {
    localStorage.removeItem('seccionGuardada');
    location.reload(); // O cargar la vista inicial
}