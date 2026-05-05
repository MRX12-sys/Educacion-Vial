function cargarContenido(url) {
    const contenedor = document.getElementById('main-content');

    // --- LÓGICA PARA EL BOTÓN DE MAPA (SIN MOVER EL TEXTO) ---
    const btnMapa = document.querySelector('.hero-content .btn-main');
    if (btnMapa) {
        if (url === 'zonas-riesgo.html') {
            btnMapa.style.display = 'inline-block';
        } else {
            btnMapa.style.display = 'none';
        }
    }
    // -------------------------------------------------------

    // 1. Guardar en la memoria del navegador qué archivo estamos cargando
    localStorage.setItem('seccionGuardada', url);

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error('Error al cargar la página');
            return response.text();
        })
        .then(html => {
            contenedor.innerHTML = html;

            // --- NUEVO: ACTIVAR FORMULARIO SI ES CONTACTO ---
            if (url === 'contacto.html') {
                inicializarFormularioContacto();
            }
            // -----------------------------------------------

            // Cerrar menú móvil
            const nav = document.getElementById('nav-menu');
            if (nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        })
        .catch(error => {
            console.error('Hubo un problema:', error);
            contenedor.innerHTML = "<h2>Error al cargar el contenido.</h2>";
        });
}

// 2. FUNCIÓN PARA RECUPERAR LA PÁGINA AL RECARGAR
window.onload = function () {
    const ultimaSeccion = localStorage.getItem('seccionGuardada');
    const btnMapa = document.querySelector('.hero-content .btn-main');

    if (ultimaSeccion && ultimaSeccion !== 'inicio_contenido.html') {
        cargarContenido(ultimaSeccion);
    } else {
        if (btnMapa) btnMapa.style.display = 'none';
    }
};

// 3. FUNCIÓN PARA EL BOTÓN DE INICIO
function irAInicio() {
    localStorage.removeItem('seccionGuardada');
    location.reload();
}

/**
 * --- FUNCIÓN COMPLEMENTARIA PARA CONTACTO ---
 */
function inicializarFormularioContacto() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("09VFFf6OLLstQ3g2I");
    }

    const form = document.getElementById("formulario");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.send("service_0awn0x1", "template_39h3kuc", {
            from_name: form.from_name.value,
            from_email: form.from_email.value,
            message: form.message.value,
            reply_to: form.from_email.value
        })
            .then(function () {
                alert("Mensaje enviado correctamente ✅");
                form.reset();
            }, function (error) {
                alert("Error al enviar ❌: " + JSON.stringify(error));
            });
    });
}

