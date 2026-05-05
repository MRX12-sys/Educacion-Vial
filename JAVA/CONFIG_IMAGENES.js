/**
 * Script Adaptado para Mobile y Desktop
 */
const IS_MOBILE = window.innerWidth <= 768;

/* ========================= */
/* 🚀 CONFIG IMÁGENES OPTIMIZADAS */
/* ========================= */
const CONFIG_IMAGENES = {
    'inicio': IS_MOBILE ? 'IMG/INICIO-small.webp' : 'IMG/INICIO.png',
    'preventivas.html': IS_MOBILE ? 'IMG/MEDIDAS-small.webp' : 'IMG/MEDIDAS IMG.png',
    'reglamento.html': IS_MOBILE ? 'IMG/reglamento-small.webp' : 'IMG/reglamento.png',
    'senaletica.html': IS_MOBILE ? 'IMG/senaleticas-small.webp' : 'IMG/señaleticas.png',
    'zonas-riesgo.html': IS_MOBILE ? 'IMG/ZONAS-small.webp' : 'IMG/ZONASRIESGO.png',
    'contacto.html': IS_MOBILE ? 'IMG/CONTACTO-small.webp' : 'IMG/CONTACTO.png'
};

const CONFIG_TEXTOS = {
    'inicio': '¡Bienvenidos a tu espacio de formación vial!',
    'preventivas.html': 'Medidas Preventivas',
    'reglamento.html': 'Reglamento de Tránsito',
    'senaletica.html': 'Guía de Señalética',
    'zonas-riesgo.html': 'Zonas de Riesgo',
    'contacto.html': 'Contáctanos'
};

/* ========================= */
/* 🚀 CACHE DE IMÁGENES */
/* ========================= */
const cacheImagenes = {};

function precargarImagen(src) {
    if (cacheImagenes[src]) return;

    const img = new Image();
    img.src = src;
    cacheImagenes[src] = true;
}

/* ========================= */
/* 🚀 FUNCIÓN PRINCIPAL MEJORADA */
/* ========================= */
function actualizarHero(url) {
    const hero = document.querySelector('.hero');
    const heroTitle = document.querySelector('.hero-content h1');

    if (!hero) return;

    const nuevaImagen = CONFIG_IMAGENES[url] || CONFIG_IMAGENES['inicio'];

    // 🔥 precarga
    precargarImagen(nuevaImagen);

    // 🔥 evita parpadeo (carga primero)
    const img = new Image();
    img.src = nuevaImagen;

    img.onload = () => {
        hero.style.backgroundImage =
            `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${nuevaImagen}')`;

        /* 👉 transición suave */
        hero.style.transition = "background-image 0.5s ease-in-out";
    };

    hero.style.backgroundSize = 'cover';
    hero.style.backgroundPosition = 'center center';

    if (heroTitle) {
        heroTitle.innerText = CONFIG_TEXTOS[url] || CONFIG_TEXTOS['inicio'];
    }
}

/* ========================= */
/* 🚀 PRECARGA GLOBAL (ULTRA PRO) */
/* ========================= */
window.addEventListener("load", () => {
    Object.values(CONFIG_IMAGENES).forEach(src => {
        precargarImagen(src);
    });
});